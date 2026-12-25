import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, CircularProgress, Paper, Typography } from '@mui/material';

import type { Contestant } from '../data/contestants.data';
import { getGame } from '../services/gameService';

function Podium() {
    const { pin } = useParams<{ pin: string }>();
    const [contestants, setContestants] = useState<Contestant[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function loadResults() {
            if (!pin) {
                setErrorMessage('A game code is required to show results.');
                setIsLoading(false);
                return;
            }

            try {
                const game = await getGame(pin);
                if (!cancelled) setContestants(game.contestants);
            } catch (error) {
                if (!cancelled) {
                    console.error('Failed to load game results:', error);
                    setErrorMessage('Could not load the final scores.');
                }
            } finally {
                if (!cancelled) setIsLoading(false);
            }
        }

        void loadResults();

        return () => {
            cancelled = true;
        };
    }, [pin]);

    const rankedContestants = [...contestants].sort(
        (first, second) => second.score - first.score
    );
    const podiumPlaces = [
        { place: 2, contestant: rankedContestants[1], height: 120, color: '#9aa5b1' },
        { place: 1, contestant: rankedContestants[0], height: 160, color: '#e8b923' },
        { place: 3, contestant: rankedContestants[2], height: 96, color: '#b87333' }
    ];

    if (isLoading) {
        return (
            <Box
                component="main"
                sx={{
                    minHeight: '100dvh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 2
                }}
            >
                <CircularProgress />
                <Typography>Loading final scores...</Typography>
            </Box>
        );
    }

    if (errorMessage) {
        return (
            <Box
                component="main"
                sx={{
                    minHeight: '100dvh',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    p: 3
                }}
            >
                <Typography role="alert" color="error">
                    {errorMessage}
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            component="main"
            sx={{
                minHeight: '100dvh',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                p: 3,
                pt: 'max(24px, env(safe-area-inset-top))',
                pb: 'max(24px, env(safe-area-inset-bottom))',
                background: 'linear-gradient(180deg, #10275c 0%, #071638 100%)',
                color: '#fff'
            }}
        >
            <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" sx={{ fontWeight: 800 }}>
                    Final scores
                </Typography>
            </Box>

            {rankedContestants.length === 0 ? (
                <Typography>No contestants joined this game.</Typography>
            ) : (
                <>
                    <Box
                        sx={{
                            width: 'min(100%, 680px)',
                            minHeight: 280,
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'center',
                            gap: { xs: 1, sm: 3 }
                        }}
                    >
                        {podiumPlaces.map(({ place, contestant, height, color }) => (
                            <Box
                                key={place}
                                sx={{
                                    width: { xs: '32%', sm: 180 },
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center'
                                }}
                            >
                                {contestant ? (
                                    <Paper
                                        elevation={5}
                                        sx={{
                                            width: '100%',
                                            boxSizing: 'border-box',
                                            mb: 1.5,
                                            p: { xs: 1, sm: 2 },
                                            borderRadius: 2
                                        }}
                                    >
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                fontWeight: 700,
                                                overflowWrap: 'anywhere'
                                            }}
                                        >
                                            {contestant.name}
                                        </Typography>
                                        <Typography variant="h5" color="primary">
                                            {contestant.score.toLocaleString()} pts
                                        </Typography>
                                    </Paper>
                                ) : (
                                    <Box sx={{ width: '100%', mb: 1.5 }} />
                                )}
                                <Box
                                    sx={{
                                        width: '100%',
                                        height,
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        borderRadius: '12px 12px 0 0',
                                        backgroundColor: color,
                                        color: '#172033',
                                        boxShadow: 4
                                    }}
                                >
                                    <Typography variant="h2" sx={{ fontWeight: 900 }}>
                                        {place}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>

                    {rankedContestants.length > 3 && (
                        <Box sx={{ width: 'min(100%, 680px)' }}>
                            <Typography variant="h5" sx={{ mb: 1 }}>
                                Final standings
                            </Typography>
                            {rankedContestants.slice(3).map((contestant, index) => (
                                <Paper
                                    key={contestant.id}
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        gap: 2,
                                        p: 1.5,
                                        mb: 1
                                    }}
                                >
                                    <Typography sx={{ overflowWrap: 'anywhere' }}>
                                        {index + 4}. {contestant.name}
                                    </Typography>
                                    <Typography sx={{ flexShrink: 0, fontWeight: 700 }}>
                                        {contestant.score.toLocaleString()} pts
                                    </Typography>
                                </Paper>
                            ))}
                        </Box>
                    )}
                </>
            )}
        </Box>
    );
}

export default Podium;
