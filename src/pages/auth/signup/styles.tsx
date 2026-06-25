import { Box, styled } from '@mui/material';

export const Main = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 'auto',
    // backgroundColor: theme.palette.background.paper,
    padding: 30,
    // height: '100%',
    [theme.breakpoints.down('sm')]: {
        margin: 0,
        padding: 0,
        paddingTop: 0,
        // height: '100dvh',
        justifyContent: 'start',
        alignItems: 'start',
    },
}));
