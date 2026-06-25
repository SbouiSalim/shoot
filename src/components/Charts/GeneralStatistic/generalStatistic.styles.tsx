import { Box, BoxProps, Paper, PaperProps, styled } from '@mui/material';

export const CustomPaper = styled(Paper)<PaperProps>(({ theme }) => ({
    display: 'flex',
    flex: 1,
    boxShadow: ' 0px 0px 9px 0px rgba(0, 0, 0, 0.25)',
    padding: theme.spacing(4, 6),
    borderRadius: 8,
    flexWrap: 'wrap',
    height: 133,
    minWidth: 100,
    backgroundColor: theme.palette.background.paper,
}));

export const Container = styled(Box)<BoxProps>(() => ({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
}));

export const Row = styled(Box)<BoxProps>(() => ({
    display: 'flex',
}));
