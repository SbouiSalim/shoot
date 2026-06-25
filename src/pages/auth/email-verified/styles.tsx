import { Box, styled } from '@mui/material';

export const Main = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 'auto',
    gap: 30,
    padding: '35px',
    height: '100%',
    // maxHeight: '100%',
    maxWidth: '350px',
    width: '100%',
    [theme.breakpoints.down('sm')]: {
        margin: 0,
        padding: 0,
        paddingTop: 35,
        height: 'calc(100vh - 150px)',
        justifyContent: 'start',
        alignItems: 'start',
    },
}));
