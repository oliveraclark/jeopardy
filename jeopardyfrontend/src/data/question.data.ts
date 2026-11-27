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
                src: `${process.env.PUBLIC_URL}/assets/flags/canada.jpg`,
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
                src: `${process.env.PUBLIC_URL}/assets/flags/nepal.svg`,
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
                src: `${process.env.PUBLIC_URL}/assets/flags/afghanistan.svg`,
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
                src: `${process.env.PUBLIC_URL}/assets/flags/ivory-coast.svg`,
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
                src: `${process.env.PUBLIC_URL}/assets/flags/vatican.svg`,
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
                src: `${process.env.PUBLIC_URL}/assets/flags/xmas-island.svg`,
                alt: 'Flag of answer'
            }
        },
        'What is Christmas Island?'
    ),
    createGameTile(
        'Songs',
        100,
        'This song was originally called "Wishing Stone"',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/wonderwall.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/wonderwall.mp3`
            }
        },
        'What is "Wonderwall" by Oasis?'
    ),
    createGameTile(
        'Songs',
        200,
        'This song has over 3 billion streams on Spotify',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/smells-like.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/smells-like.mp3`
            }
        },
        'What is "Smells Like Teen Spirit" by Nirvana?'
    ),
    createGameTile(
        'Songs',
        400,
        'This song released 7 months before the artist\'s death death',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/eyez.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/eyez.mp3`
            }
        },
        'What is "All Eyez On Me" by 2Pac'
    ),
    createGameTile(
        'Songs',
        500,
        'This song\'s title comes from the Roland JP-8080 synthesizer',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/sandstorm.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/sandstorm.mp3`
            }
        },
        'What is "Sandstorm" by Darude'
    ),
    createGameTile(
        'Songs',
        600,
        'This song was released in 1977 and featured in a Marvel movie',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/the-chain.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/the-chain.mp3`
            }
        },
        'What is "The Chain" by Fleetwood Mac?'
    )
];