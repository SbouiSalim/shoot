import { Box, styled } from '@mui/material';

export const Main = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 'auto',
    gap: 25, // backgroundImage: `url(${Images.backgroundAuth})`,
    // backgroundSize: '100vw 100%',
    // minHeight: '100dvh',
    // backgroundRepeat: 'no-repeat',
    // backgroundPosition: 'center-center',
    // objectFit: 'cover',
    padding: '35px',
    // height: '100%',
    [theme.breakpoints.down('sm')]: {
        margin: 0,
        padding: 0,
        paddingTop: 0,
        height: 'calc(100vh - 150px)',
        justifyContent: 'start',
        alignItems: 'start',
    },
}));
