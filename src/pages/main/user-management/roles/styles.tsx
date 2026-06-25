import { Paper, styled } from '@mui/material';

export const BoxSearch = styled(Paper)(({ theme }) => ({
    background: theme.palette.background.paper,
    display: 'flex',
    gap: 25,
    flexWrap: 'wrap',
    [theme.breakpoints.down('md')]: {
        flexDirection: 'column',
        gap: 5,
        padding: '12px',
    },
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        gap: 10,
        padding: '12px',
    },
}));
