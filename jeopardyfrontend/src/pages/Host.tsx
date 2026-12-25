import { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { gameTiles } from '../data/question.data';
import { Contestant } from '../data/contestants.data';
import { BuzzerStatus, GameState } from '../types/game.types';

import { Box, Button, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import SentimentNeutralIcon from '@mui/icons-material/SentimentNeutral';
import WhatshotIcon from '@mui/icons-material/Whatshot';

import { getGame } from '../services/gameService';
import { useGameState } from '../hooks/useGameState';
import type { GameAudioId } from '../hooks/useGameAudio';
import * as signalR from "@microsoft/signalr";

function Host() {
    const { pin } = useParams<{ pin: string }>();
    const navigate = useNavigate();
    const connectionRef = useRef<signalR.HubConnection | null>(null);
    const [signalRReady, setSignalRReady] = useState(false);
    
    const [selectedContestant, setSelectedContestant] = useState<Contestant>();

    const {
        selectedQuestion,
        gameState,
        updateGameState,
        selectQuestionById,
        changeBuzzers,
        updateContestantScore,
        markQuestionAnswered,
        addContestantToState
    } = useGameState();

    const handleContestantChange = (event: SelectChangeEvent<string>) => {
        const contestant = gameState?.contestants.find(
            candidate => candidate.id === event.target.value
        );
        setSelectedContestant(contestant);
    };

    const handleSoundClick = async (audioId: GameAudioId) => {
        if (!selectedContestant || !pin) return;

        const connection = connectionRef.current;
        if (!connection || connection.state !== signalR.HubConnectionState.Connected) {
            console.error('SignalR is not connected');
            return;
        }

        try {
            await connection.invoke(
                'PlayAudio',
                pin,
                selectedContestant.id,
                audioId
            );
        } catch (error) {
            console.error('Failed to request laugh track:', error);
        }
    };

    const endGame = async () => {
        const connection = connectionRef.current;
        if (!connection || connection.state !== signalR.HubConnectionState.Connected) {
            console.error('SignalR is not connected');
            return;
        }

        try {
            await connection.invoke(
                'EndGame',
                pin,
            );
        } catch (error) {
            console.error('Failed to request laugh track:', error);
        }
    }

    useEffect(() => {
        let connection: signalR.HubConnection | null = null;
        let cancelled = false;

    async function loadHostScreen() {
        if (!pin) {
            navigate('/', { replace: true });
            return;
        }

        try {
            const fetchedGame = await getGame(pin);

            if (cancelled) return;

            const loadedGameState: GameState = {
                id: fetchedGame.gameId,
                pin,
                contestants: fetchedGame.contestants,
                gameQuestions: gameTiles.map(question => ({
                    ...question,
                    answered: fetchedGame.answeredQuestionIds.includes(question.id)
                })),
                selectedQuestionId: null,
                buzzerStatus: BuzzerStatus.NotActive
            };

            updateGameState(loadedGameState);

            // Create SignalR connection
            connection = new signalR.HubConnectionBuilder()
                .withUrl('/gameHub')
                .withAutomaticReconnect()
                .build();

            connectionRef.current = connection;

            // Listen for contestants joining
            connection.on(
                'ContestantJoined',
                (contestant: Contestant) => {
                    if (!cancelled) {
                        addContestantToState(contestant);
                    }
                }
            );

            connection.on(
                'ScoreChange',
                (contestantId: string, score: number, questionId: string) => {
                    if (cancelled) return;

                    updateContestantScore(contestantId, score);
                    if (score > 0) markQuestionAnswered(questionId);
                }
            );

            connection.on('BuzzersChanged', (
                questionId: string | null,
                buzzerStatusString: string
            ) => {
                selectQuestionById(questionId);
                changeBuzzers(
                    buzzerStatusString === 'Active'
                        ? BuzzerStatus.Active
                        : BuzzerStatus.NotActive
                );
            });
            

            connection.onreconnected(async () => {
                if (cancelled) return;

                console.log('SignalR reconnected. Rejoining game:', pin);

                try {
                    await connection?.invoke('JoinGame', pin);
                    if (!cancelled) setSignalRReady(true);
                    console.log('Successfully rejoined game:', pin);
                } catch (error) {
                    console.error('Failed to rejoin game:', error);
                }
            });

            connection.onreconnecting(() => {
                if (!cancelled) setSignalRReady(false);
            });

            connection.onclose(() => {
                if (!cancelled) setSignalRReady(false);
            });

            // Connect and join the game group
            await connection.start();

            if (cancelled) {
                await connection.stop();
                return;
            }

            await connection.invoke('JoinGame', pin);
            if (!cancelled) setSignalRReady(true);

            console.log('Connected to SignalR game:', pin);

        } catch (error) {
            console.error('Failed to load game:', error);

            if (!cancelled) {
                navigate('/', { replace: true });
            }
        }
    }

    loadHostScreen();

    return () => {
        cancelled = true;

        if (connection) {
            if (connectionRef.current === connection) {
                connectionRef.current = null;
            }
            void connection.stop();
        }
    };
    }, [
        pin,
        navigate,
        updateGameState,
        addContestantToState,
        updateContestantScore,
        markQuestionAnswered,
        selectQuestionById,
        changeBuzzers
    ]);

    return (
        <Box
            component="main"
            sx={{
                height: '100dvh',
                width: '100%',
                boxSizing: 'border-box',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                p: 2,
                pt: 'max(16px, env(safe-area-inset-top))',
                pb: 'max(16px, env(safe-area-inset-bottom))'
            }}
        >
            <Button onClick={() => void endGame()} variant='contained' sx={{width: '200px'}}>Finish Game</Button>
            <Box
                sx={{
                    width: '100%',
                    flex: '1 1 0',
                    minHeight: 0,
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 2,
                    p: 2,
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 2,
                    overflowY: 'auto'
                }}
            >
                <Typography
                    variant="h2"
                    sx={{
                        minHeight: '1.2em',
                        fontSize: 'clamp(1.5rem, 7vw, 2.5rem)',
                        lineHeight: 1.2,
                        overflowWrap: 'anywhere'
                    }}
                >
                    {selectedQuestion?.hint ?? ''}
                </Typography>
                <Typography
                    variant="h2"
                    sx={{
                        minHeight: '1.2em',
                        fontSize: 'clamp(1.5rem, 7vw, 2.5rem)',
                        lineHeight: 1.2,
                        overflowWrap: 'anywhere'
                    }}
                >
                    {selectedQuestion?.answer ?? ''}
                </Typography>
            </Box>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    gap: 1,
                    flexShrink: 0,
                    width: '100%',
                    minHeight: '200px'
                }}
            >
                <FormControl fullWidth required sx={{mb: 3, maxWidth: '400px'}}>
                    <InputLabel id="contestant-select">Contestant</InputLabel>
                    <Select
                        labelId="contestant-select"
                        label="Contestant"
                        value={selectedContestant?.id ?? ''}
                        onChange={handleContestantChange}
                        sx={{ minHeight: 56, fontSize: '1.125rem' }}
                    >
                        {gameState?.contestants.map(contestant => (
                            <MenuItem key={contestant.id} value={contestant.id}>
                                {contestant.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                {!signalRReady && (
                    <Typography role="status" variant="body2" color="text.secondary">
                        Connecting to game...
                    </Typography>
                )}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                        gap: 1,
                        width: '100%'
                    }}
                >
                    <Button
                        size="small"
                        variant="contained"
                        aria-label="Play laugh track"
                        disabled={!signalRReady || !selectedContestant}
                        sx={{
                            minWidth: 56,
                            width: 56,
                            height: 56,
                            p: 1,
                            justifySelf: 'center',
                            touchAction: 'manipulation'
                        }}
                        onClick={() => void handleSoundClick('laughTrack')}
                    >
                        <SentimentVerySatisfiedIcon fontSize="medium" />
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        aria-label="Play laugh track"
                        disabled={!signalRReady || !selectedContestant}
                        sx={{
                            minWidth: 56,
                            width: 56,
                            height: 56,
                            p: 1,
                            justifySelf: 'center',
                            touchAction: 'manipulation'
                        }}
                        onClick={() => void handleSoundClick('correct')}
                    >
                        <ThumbUpIcon fontSize="medium" />
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        aria-label="Play laugh track"
                        disabled={!signalRReady || !selectedContestant}
                        sx={{
                            minWidth: 56,
                            width: 56,
                            height: 56,
                            p: 1,
                            justifySelf: 'center',
                            touchAction: 'manipulation'
                        }}
                        onClick={() => void handleSoundClick('incorrect')}
                    >
                        <ThumbDownIcon fontSize="medium" />
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        aria-label="Play laugh track"
                        disabled={!signalRReady || !selectedContestant}
                        sx={{
                            minWidth: 56,
                            width: 56,
                            height: 56,
                            p: 1,
                            justifySelf: 'center',
                            touchAction: 'manipulation'
                        }}
                        onClick={() => void handleSoundClick('ohno')}
                    >
                        <SentimentDissatisfiedIcon fontSize="medium" />
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        aria-label="Play laugh track"
                        disabled={!signalRReady || !selectedContestant}
                        sx={{
                            minWidth: 56,
                            width: 56,
                            height: 56,
                            p: 1,
                            justifySelf: 'center',
                            touchAction: 'manipulation'
                        }}
                        onClick={() => void handleSoundClick('fah')}
                    >
                        <SentimentNeutralIcon fontSize="medium" />
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        aria-label="Play boom sound"
                        disabled={!signalRReady || !selectedContestant}
                        sx={{
                            minWidth: 56,
                            width: 56,
                            height: 56,
                            p: 1,
                            justifySelf: 'center',
                            touchAction: 'manipulation'
                        }}
                        onClick={() => void handleSoundClick('boom')}
                    >
                        <WhatshotIcon fontSize="medium" />
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
export default Host