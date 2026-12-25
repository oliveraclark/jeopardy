
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';

import GameBoard from '../components/common/GameBoard';
import QuestionDialogue from '../components/common/QuestionDialogue';
import Leaderboard from '../components/common/Leaderboard';
import Buzzer from '../components/common/Buzzer';

import { gameTiles } from '../data/question.data';
import { Contestant } from '../data/contestants.data';
import { BuzzerStatus, GameQuestion, GameState } from '../types/game.types';

import { recordAnsweredQuestion } from '../services/contestantService';
import { getGame, switchBuzzers } from '../services/gameService';
import { useGameState } from '../hooks/useGameState';
import { isGameAudioId, useGameAudio } from '../hooks/useGameAudio';
import * as signalR from "@microsoft/signalr";

function Game() {
    const { pin } = useParams<{ pin: string }>();
    const isHost = localStorage.getItem('isHost') === 'true';
    const contestantID = localStorage.getItem('contestantID');
    const navigate = useNavigate();
    const {
        audioError,
        enableAudio,
        isAudioEnabled,
        isEnablingAudio,
        playAudio
    } = useGameAudio();

    const {
        selectedQuestion,
        gameState,
        updateGameState,
        selectQuestionById,
        updateContestantScore,
        markQuestionAnswered,
        addContestantToState,
        changeBuzzers
    } = useGameState();

    useEffect(() => {
        let connection: signalR.HubConnection | null = null;
        let cancelled = false;

        async function loadGame() {
            if (!pin || (!isHost && !contestantID)) {
                navigate('/', { replace: true });
                return;
            }

            try {
                const fetchedGame = await getGame(pin);

                if (cancelled) return;

                if (!isHost) {
                    const joined = fetchedGame.contestants.some(
                        (contestant: Contestant) =>
                            contestant.id === contestantID
                    );

                    if (!joined) {
                        navigate('/', { replace: true });
                        return;
                    }
                }

                const loadedGameState: GameState = {
                    id: fetchedGame.gameId,
                    pin,
                    contestants: fetchedGame.contestants,
                    gameQuestions: gameTiles.map(question => ({
                        ...question,
                        answered: fetchedGame.answeredQuestionIds.includes(question.id)
                    })),
                    selectedQuestionId: null,
                    buzzerStatus: BuzzerStatus.Active
                };

                updateGameState(loadedGameState);

                const hubConnection = new signalR.HubConnectionBuilder()
                    .withUrl('/gameHub')
                    .withAutomaticReconnect()
                    .build();
                connection = hubConnection;

                hubConnection.on(
                    'ContestantJoined',
                    (contestant: Contestant) => {
                        if (!cancelled) {
                            addContestantToState(contestant);
                        }
                    }
                );

                hubConnection.on('EndGame', () => {
                    if (!cancelled && pin) {
                        navigate(`/game/${pin}/podium`);
                    }
                });

                if (!isHost) {
                    hubConnection.on(
                        'ScoreChange',
                        (contestantId: string, score: number, questionId: string) => {
                            if (cancelled) return;

                            updateContestantScore(contestantId, score);
                            if (score > 0) markQuestionAnswered(questionId);
                        }
                    );

                    hubConnection.on('BuzzersChanged', (questionId: string | null, buzzerStatusString: string) => {
                        selectQuestionById(questionId);
                        changeBuzzers(buzzerStatusString === "Active" ? BuzzerStatus.Active : BuzzerStatus.NotActive)
                    });

                    hubConnection.on('PlayAudio', (audioId: string) => {
                        if (cancelled) return;

                        if (!isGameAudioId(audioId)) {
                            console.error(`Received unknown game audio ID: ${audioId}`);
                            return;
                        }

                        void playAudio(audioId).catch(error => {
                            console.error(`Failed to play game audio "${audioId}":`, error);
                        });
                    });
                }

                const joinGame = async () => {
                    if (isHost) {
                        await hubConnection.invoke('JoinGame', pin);
                        return;
                    }

                    if (!contestantID) {
                        throw new Error('Cannot join the game without a contestant ID.');
                    }

                    await hubConnection.invoke(
                        'JoinContestantGame',
                        pin,
                        contestantID
                    );
                };

                hubConnection.onreconnected(async () => {
                    if (cancelled) return;

                    console.log('SignalR reconnected. Rejoining game:', pin);

                    try {
                        await joinGame();
                        console.log('Successfully rejoined game:', pin);
                    } catch (error) {
                        console.error('Failed to rejoin game:', error);
                    }
                });

                await hubConnection.start();

                if (cancelled) {
                    await hubConnection.stop();
                    return;
                }

                await joinGame();

                console.log('Connected to SignalR game:', pin);

            } catch (error) {
                if (cancelled) return;

                console.error('Failed to load game:', error);
                navigate('/', { replace: true });
            }
        }

        void loadGame();

        return () => {
            cancelled = true;

            if (connection) {
                void connection.stop();
            }
        };
    }, [
        pin,
        isHost,
        contestantID,
        navigate,
        updateGameState,
        addContestantToState,
        updateContestantScore,
        markQuestionAnswered,
        selectQuestionById,
        changeBuzzers,
        playAudio
    ]);

    async function submitAnswer(
        contestant: Contestant,
        score: number,
        answeredQuestion: GameQuestion
    ) {
        if (!pin) return;

        try {
            await recordAnsweredQuestion({
                gamePin: pin,
                id: contestant.id,
                score,
                questionId: answeredQuestion.id
            });

            updateContestantScore(contestant.id, score);

            if (score > 0) {
                markQuestionAnswered(answeredQuestion.id);
            }

        } catch (error) {
            console.error('Failed to update game state:', error);
        }
    }

    async function handleSelectQuestion(question: GameQuestion | null) {
        const questionId = question ? question.id : null;
        const buzzerStatus = gameState?.buzzerStatus ?? BuzzerStatus.Active

        selectQuestionById(questionId);
        changeBuzzers(buzzerStatus);

        if (pin && gameState) {
            const response = await switchBuzzers(pin, buzzerStatus, questionId);
            if (!response.ok) {
                throw new Error('Failed to open buzzers question');
            }
        }
    }

    if (!gameState) {
        return <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh'
            }}
        >
            <h1>Loading game...</h1>
        </Box>
    }

    const gameCode = pin && (
        <Box
            sx={{
                position: 'fixed',
                top: 'max(12px, env(safe-area-inset-top))',
                left: 'max(12px, env(safe-area-inset-left))',
                zIndex: 1300,
                px: 1.5,
                py: 0.75,
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                backgroundColor: 'background.paper'
            }}
        >
            <Typography variant="h4" sx={{ fontWeight: 400 }}>
                Game code: {pin}
            </Typography>
        </Box>
    );

    if(!isHost && contestantID) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100dvh'
                }}
            >
                {gameCode}
                <Buzzer
                    gamePin={gameState.pin}
                    contestantId={contestantID}
                    question={selectedQuestion}
                    status={gameState.buzzerStatus}
                />
                {(!isAudioEnabled || audioError) && (
                    <Box
                        sx={{
                            position: 'fixed',
                            right: 'max(12px, env(safe-area-inset-right))',
                            bottom: 'max(12px, env(safe-area-inset-bottom))',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-end',
                            gap: 0.5,
                            zIndex: 1300
                        }}
                    >
                        {audioError && (
                            <Typography
                                role="alert"
                                color="error"
                                sx={{ maxWidth: 240, textAlign: 'right' }}
                            >
                                {audioError}
                            </Typography>
                        )}
                        {!isAudioEnabled && (
                            <Button
                                variant="outlined"
                                size="small"
                                onClick={enableAudio}
                                disabled={isEnablingAudio}
                                sx={{
                                    minHeight: 36,
                                    px: 1.5,
                                    color: 'text.secondary',
                                    borderColor: 'divider',
                                    backgroundColor: 'background.paper',
                                    boxShadow: 'none',
                                    textTransform: 'none',
                                    whiteSpace: 'nowrap',
                                    '&:hover': {
                                        borderColor: 'text.secondary',
                                        backgroundColor: 'background.paper'
                                    }
                                }}
                            >
                                {isEnablingAudio ? 'Preparing audio...' : 'Enable audio'}
                            </Button>
                        )}
                    </Box>
                )}
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh'
            }}
        >
            {gameCode}
            <Leaderboard contestants={gameState.contestants} />

            <GameBoard
                questions={gameState.gameQuestions}
                onSelectQuestion={handleSelectQuestion}
            />

            {selectedQuestion && (
                <QuestionDialogue
                    question={selectedQuestion}
                    setQuestion={handleSelectQuestion}
                    onSubmit={submitAnswer}
                    contestants={gameState.contestants}
                />
            )}
        </Box>
    );
}

export default Game;
