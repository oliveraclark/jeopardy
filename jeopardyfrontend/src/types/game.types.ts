import { Contestant } from "../data/contestants.data";

export enum BuzzerStatus {
    NotActive = 'NotActive',
    Active = 'Active'
}

interface QuestionBase {
    id: string;
    category: string;
    value: number;
    hint: string;
    answer: string;
    answered: boolean;
}

export type GameQuestion = QuestionBase & (
    | { kind: 'text'; clue: { text: string } }
    | { kind: 'image'; clue: { src: string; alt: string } }
    | { kind: 'audio'; clue: { hintSrc: string; answerSrc: string } }
);

export interface GameState {
    id: string,
    pin: string,
    contestants: Contestant[]
    gameQuestions: GameQuestion[]
    selectedQuestionId: string | null
    buzzerStatus: BuzzerStatus
}
