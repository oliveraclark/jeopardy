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
    //Technology
    createGameTile(
        'Technology',
        100,
        'This keyboard letter combined with "CTRL" is the print command on a standarded keyboard',
        {
            kind: 'text',
            clue: {
                text: 'This keyboard letter combined with "CTRL" is the print command on a standarded keyboard'
            }
        },
        'What P?'
    ),
    createGameTile(
        'Technology',
        200,
        'This base-2 system is used to distinguish "On" or "Off" in all computer systems',
        {
            kind: 'text',
            clue: {
                text: 'This base-2 system is used to distinguish "On" or "Off" in all computer systems'
            }
        },
        'What is binary?'
    ),
    createGameTile(
        'Technology',
        300,
        'This private research university has a 4.6% admission rate and is located in Massachusetts',
        {
            kind: 'text',
            clue: {
                text: 'This private research university has a 4.6% admission rate and is located in Massachusetts'
            }
        },
        'What is MIT?'
    ),
    createGameTile(
        'Technology',
        400,
        'This commonplace medical device is a plunger attached to a cylindrical tube, allowing for even \
        intake and discharge of fluids',
        {
            kind: 'text',
            clue: {
                text: 'This commonplace medical device is a plunger attached to a cylindrical tube, allowing for even \
        intake and discharge of fluids'
            }
        },
        'What is a syringe?'
    ),
    createGameTile(
        'Technology',
        500,
        'COVID-19 revived this near obsolete Drinker Tank, popular polio-era negative pressure ventilator',
        {
            kind: 'text',
            clue: {
                text: 'COVID-19 revived this near obsolete Drinker Tank, popular polio-era negative pressure ventilator'
            }
        },
        'What an Iron Lung?'
    ),
    createGameTile(
        'Technology',
        600,
        'Often pronounced “gooey”, this three word tech term is shortened to GUI',
        {
            kind: 'text',
            clue: {
                text: 'Often pronounced “gooey”, this three word tech term is shortened to GUI'
            }
        },
        'What is graphical user interface?'
    ),
    createGameTile(
        'Technology',
        700,
        'This open-source code base developed by Linus Torvalds in 1991 is used in items such as cars, smart fridges, and even nuclear submarines',
        {
            kind: 'text',
            clue: {
                text: 'This open-source code base first developed by Linus Torvalds in 1991 is used in items such as cars, smart fridges, and even nuclear submarines'
            }
        },
        'What Linux?'
    ),

    createGameTile(
        'Movie Frames',
        100,
        'This film is the third installment in the trilogy',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/title-cards/return-of-the-king.jpg`,
                alt: 'Return of the king'
            }
        },
        'What is Lord of the Rings: Return of the King?'
    ),
    createGameTile(
        'Movie Frames',
        200,
        'One of the IMAX cameras in this film was destroyed in a stunt chase',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/title-cards/dark-knight.webp`,
                alt: 'How to'
            }
        },
        'What is How to Lose a Guy in 10 Days?'
    ),
    createGameTile(
        'Movie Frames',
        300,
        '"Cook the man some fucken eggs bitch" is a famous line in this movie',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/title-cards/once.jpg`,
                alt: 'How to'
            }
        },
        'What is Once Were Warriors?'
    ),
    createGameTile(
        'Movie Frames',
        400,
        'This film is bsaed on a short story cartoon book of the same name',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/title-cards/how-to.avif`,
                alt: 'How to'
            }
        },
        'What is How to Lose a Guy in 10 Days?'
    ),
    createGameTile(
        'Movie Frames',
        500,
        'This film is the first project shot entirely on digital cameras compared to film for the directors',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/title-cards/ballard.webp`,
                alt: 'How to'
            }
        },
        'What is The Ballard of Buster Scruggs?'
    ),
    createGameTile(
        'Movie Frames',
        600,
        'This film tributes a famous Tom Cruise movie in many ways',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/title-cards/planes.png`,
                alt: 'How to'
            }
        },
        'What is Planes?'
    ),
    createGameTile(
        'Movie Frames',
        700,
        'This film is about the abduction and murder of three civil rights workers',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/title-cards/burning.png`,
                alt: 'How to'
            }
        },
        'What is Mississippi Burning?'
    ),

    //Pop Culture
    createGameTile(
        'Pop Culture',
        100,
        'This acronym means "Shaking my head."',
        {
            kind: 'text',
            clue: {
                text: 'This acronym means "Shaking my head"'
            }
        },
        'What is SMH?'
    ),
    createGameTile(
        'Pop Culture',
        200,
        'This Harry Potter character is "The half-blood prince"',
        {
            kind: 'text',
            clue: {
                text: 'This Harry Potter Character is "The half-blood prince"'
            }
        },
        'Who is Severus Snape?'
    ),
    createGameTile(
        'Pop Culture',
        300,
        'This modern-day item made a cameo in the final season of Game of Thrones',
        {
            kind: 'text',
            clue: {
                text: 'This modern-day item made a cameo in the final season of Game of Thrones'
            }
        },
        'What is a Starbucks cup?'
    ),
    createGameTile(
        'Pop Culture',
        400,
        'Among Justin Bieber\’s five major confirmed relationships, this actress and singer was considered his highest-profile girlfriend.',
        {
            kind: 'text',
            clue: {
                text: 'Among Justin Bieber\’s five major confirmed relationships, this actress and singer was considered his highest-profile girlfriend.'
            }
        },
        'What is Selena Gomez?'
    ),
    createGameTile(
        'Pop Culture',
        500,
        'This actor is the highest-grossing actor of all time',
        {
            kind: 'text',
            clue: {
                text: 'This actor is the highest grossing actor of all time'
            }
        },
        'Who is Samuel L. Jackson?'
    ),
    createGameTile(
        'Pop Culture',
        600,
        'This fictional airline crashed on a seemingly deserted island in the TV show "Lost"',
        {
            kind: 'text',
            clue: {
                text: 'This fictional airline crashed on a seemingly deserted island in the TV show "Lost"'
            }
        },
        'What is Oceanic Airlines?'
    ),
    createGameTile(
        'Pop Culture',
        700,
        'This comedian got his start on the TV show Mork and Mindy',
        {
            kind: 'text',
            clue: {
                text: 'This comedian got his start on the TV show Mork and Mindy'
            }
        },
        'Who is Roblin Williams?'
    ),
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
        'Flags',
        700,
        'This place is known as the "Centennial State" and has a population of 6 million people',
        {
            kind: 'image',
            clue: {
                src: `${process.env.PUBLIC_URL}/assets/flags/colorado.svg`,
                alt: 'Flag of answer'
            }
        },
        'What is Colorado?'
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
        300,
        'Bob Dylan originally wrote the melody and chrous stetch of this song',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/wagon.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/wagon.mp3`
            }
        },
        'What is "Wagon Wheel" by Darius Rucker ?'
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
        'This song features in a movie starring actors who have also appeared in films such as Dune, High School Musical, X-Men, and more.',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/never.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/never.mp3`
            }
        },
        'What is "Never Enough" by Loren Allred (Greatest Showman)'
    ),
    createGameTile(
        'Songs',
        700,
        'This song was a solo debut for this former band member',
        {
            kind: 'audio',
            clue: {
                hintSrc: `${process.env.PUBLIC_URL}/assets/songs/hint/sign.mp3`,
                answerSrc: `${process.env.PUBLIC_URL}/assets/songs/answer/sign.mp3`
            }
        },
        'What is "Sign of the Times" by Harry Styles?'
    ),
    createGameTile(
        'Sports',
        100,
        'Winning three world cups, this team is considered one of the best in the world',
        {
            kind: 'text',
            clue: {
                text: 'Winning three world cups, this team is considered one of the best in the world'
            }
        },
        'Who are the All Blacks?'
    ),
    createGameTile(
        'Sports',
        200,
        'This sports ball has 300-500 dimples on average',
        {
            kind: 'text',
            clue: {
                text: 'This sports ball has 300-500 dimples on average'
            }
        },
        'What is a golf ball?'
    ),
    createGameTile(
        'Sports',
        300,
        'This city will be the host of the 2032 Olympic games',
        {
            kind: 'text',
            clue: {
                text: 'This city will be the host of the 2032 Olympic games'
            }
        },
        'What is Brisbane?'
    ),
    createGameTile(
        'Sports',
        400,
        'This esports game\'s biggest individual tournament prize was $3 million USD, awarded to the winner of its World Cup Solo Finals',
        {
            kind: 'text',
            clue: {
                text: 'This esports game\'s biggest individual tournament prize was $3 million USD, awarded to the winner of its World Cup Solo Finals'
            }
        },
        'What is Fortnite?'
    ),
    createGameTile(
        'Sports',
        500,
        '"Stale fish" and "Mule kick" are used terms in this sport',
        {
            kind: 'text',
            clue: {
                text: '"Stale fish" and "Mule kick" are used terms in this sport'
            }
        },
        'What is Snowboarding?'
    ),
    createGameTile(
        'Sports',
        600,
        'New Zealand and Australia compete for this rugby union trophy, first contested in 1932',
        {
            kind: 'text',
            clue: {
                text: 'New Zealand and Australia compete for this rugby union trophy, first contested in 1932'
            }
        },
        'What is the Bledisloe Cup?'
    ),
    createGameTile(
        'Sports',
        700,
        'Jesse Owens won his fourth gold medal at the 1936 Berlin Olympics as part of this relay event',
        {
            kind: 'text',
            clue: {
                text: 'Jesse Owens won his fourth gold medal at the 1936 Berlin Olympics as part of this relay event'
            }
        },
        'What is the 4x100-metre relay?'
    ),
];