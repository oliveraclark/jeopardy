import { GameQuestion } from "../types/game.types";

type QuestionClue =
    | Pick<Extract<GameQuestion, { kind: 'text' }>, 'kind' | 'clue'>
    | Pick<Extract<GameQuestion, { kind: 'image' }>, 'kind' | 'clue'>
    | Pick<Extract<GameQuestion, { kind: 'audio' }>, 'kind' | 'clue'>;

function createGameTile(
    category: string,
    value: number,
    hint: string,
    questionClue: QuestionClue,
    answer: string,
): GameQuestion {
    const baseQuestion = {
        id: `${category.toLowerCase()}-${value}`,
        category,
        value,
        hint,
        answer,
        answered: false
    };

    switch (questionClue.kind) {
        case 'text':
            return { ...baseQuestion, kind: 'text', clue: questionClue.clue };
        case 'image':
            return { ...baseQuestion, kind: 'image', clue: questionClue.clue };
        case 'audio':
            return { ...baseQuestion, kind: 'audio', clue: questionClue.clue };
    }
}

export const gameTiles: GameQuestion[] = [
    // Flags
    createGameTile(
        'Flags',
        100,
        'This North American country’s flag features a red maple leaf on a white field.',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/canada.jpg`,
                alt: 'Flag of Canada'
            }
        },
        'What is Canada?'
    ),
    createGameTile(
        'Flags',
        200,
        'This is the only national flag that is not rectangular and consists of two stacked pennants.',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/nepal.svg`,
                alt: 'Flag of Nepal'
            }
        },
        'What is Nepal?'
    ),
    createGameTile(
        'Flags',
        300,
        'This landlocked country between Central and South Asia has Kabul as its capital.',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/afghanistan.svg`,
                alt: 'Flag of Afghanistan'
            }
        },
        'What is Afghanistan?'
    ),
    createGameTile(
        'Flags',
        400,
        'This country has a flag of orange, white, and green vertical stripes.',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/ivory-coast.svg`,
                alt: 'Flag of Ivory Coast'
            }
        },
        'What is Ivory Coast?'
    ),
    createGameTile(
        'Flags',
        500,
        'This European city-state is an independent enclave within Rome, and its flag is yellow and white.',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/vatican.svg`,
                alt: 'Flag of Vatican City'
            }
        },
        'What is Vatican City?'
    ),
    createGameTile(
        'Flags',
        600,
        'his remote Australian territory’s flag features a golden seabird and the Southern Cross.',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/xmas-island.svg`,
                alt: 'Flag of answer'
            }
        },
        'What is Christmas Island?'
    )
];