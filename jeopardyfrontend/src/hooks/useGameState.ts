
import { useCallback, useState } from "react";
import { GameState, GameQuestion, BuzzerStatus } from "../types/game.types";
import { Contestant } from "../data/contestants.data";

export function useGameState() {
    const [gameState, setGameState] = useState<GameState | null>(null);

    const updateGameState = useCallback((newState: GameState) => {
        setGameState(newState);
    }, []);

    const selectQuestionById = useCallback((questionId: string | null) => {
        setGameState(current => {
            if (!current) return current;

            const question =
                current.gameQuestions.find(q => q.id === questionId) ?? null;

            return {
                ...current,
                selectedQuestionId: question?.id ?? null
            };
        });
    }, []);

    const changeBuzzers = useCallback((buzzerStatus: BuzzerStatus) => {
        setGameState(current => {
            if (!current) return current;

            return {
                ...current,
                buzzerStatus: buzzerStatus
            };
        });
    }, []);

    const addContestantToState = useCallback((contestant: Contestant) => {
        setGameState(current => {
            if (!current) return current;

            const alreadyExists = current.contestants.some(
                existing => existing.id === contestant.id
            );

            if (alreadyExists) return current;

            return {
                ...current,
                contestants: [...current.contestants, contestant]
            };
        });
    }, []);

    const updateContestantScore = useCallback((
        contestantId: string,
        score: number
    ) => {
        setGameState(current => {
            if (!current) return current;

            return {
                ...current,
                contestants: current.contestants.map(contestant =>
                    contestant.id === contestantId
                        ? {
                            ...contestant,
                            score: contestant.score + score,
                            nIncorrect: score < 0
                                ? contestant.nIncorrect + 1
                                : contestant.nIncorrect,
                            nCorrect: score > 0
                                ? contestant.nCorrect + 1
                                : contestant.nCorrect
                        }
                        : contestant
                )
            };
        });
    }, []);

    const markQuestionAnswered = useCallback((questionId: string) => {
        setGameState(current => {
            if (!current) return current;

            return {
                ...current,
                gameQuestions: current.gameQuestions.map(question =>
                    question.id === questionId
                        ? { ...question, answered: true }
                        : question
                ),
                selectedQuestionId: null
            };
        });
    }, []);

    const selectedQuestion = gameState?.gameQuestions.find(
        question => question.id === gameState.selectedQuestionId
    ) ?? null;

    return {
        gameState,
        selectedQuestion,
        updateGameState,
        updateContestantScore,
        markQuestionAnswered,
        addContestantToState,
        selectQuestionById,
        changeBuzzers
    };
}
