import { Box, Paper, styled } from '@mui/material';

export const Main = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.background.default,
    padding: 20,
    borderRadius: 15,
    display: 'flex',
    gap: 15,
    flexDirection: 'column',
}));
export const Card = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    borderRadius: 15,
    padding: 20,
}));
