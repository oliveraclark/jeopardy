import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import type { GameQuestion } from '../../types/game.types';

interface GameBoardProps {
    questions: GameQuestion[],
    onSelectQuestion: (question: GameQuestion) => void;
}

function GameBoard({ questions, onSelectQuestion }: GameBoardProps) {

    const questionCategories = [...new Set(questions.map(question => question.category))];
    const gameQuestions: GameQuestion[] = questions;

    return (
        <Box sx={{width: '100em', display: 'flex', flexWrap: 'nowrap', gap: 2, overflowX: 'auto' }}>
        {questionCategories.map((category) => (
            <TableContainer
                component={Paper}
                key={category}
                sx={{ flex: '1 0'}}
            >
            <Table aria-label={`${category} questions`}>
            <TableHead>
                <TableRow sx={{bgcolor: '#2c387e', flex: '1', height: '100px'}}>
                    <TableCell sx={{fontSize: '2em', fontWeight: 'bold', color: 'white'}} align="center">
                        {category.toUpperCase()}
                    </TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {gameQuestions.filter(item => item.category === category).map((row) => (
                    <TableRow
                    key={row.id}
                    >
                        <TableCell
                            component="th"
                            scope="row"
                            sx={{
                                textAlign: 'center',
                                fontSize: '3em',
                                cursor: row.answered ? 'default' : 'pointer',
                                color: row.answered ? 'grey.600' : 'inherit',
                                bgcolor: row.answered ? 'grey.300' : 'inherit',
                            }}
                            onClick={() => {
                                if (!row.answered) {
                                    onSelectQuestion(row);
                                }
                            }}
                        >
                            ${row.value}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        </TableContainer>
        ))}
        </Box>
  );
}
export default GameBoard