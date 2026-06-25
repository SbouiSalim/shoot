import { Paper, styled, Typography } from '@mui/material';

export const BoxDetailsEvent = styled(Paper)(({ theme }) => ({
    background: theme.palette.background.paper,
    borderRadius: '12px',
    display: 'flex',
    padding: '16px 16px 12px 16px',
    gap: 25,
    flexWrap: 'wrap',
    width: 'auto',
    flexDirection: 'column',
    alignContent: 'start',

    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        gap: 10,
        padding: '12px',
    },
}));
export const TypographyTitle = styled(Typography)(({ theme }) => ({
    color: theme.palette.text.primary,
    fontWeight: 'bold',
    fontSize: '16px',
}));
