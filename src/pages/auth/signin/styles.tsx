import { Box, styled } from '@mui/material';

export const Main = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    margin: 'auto',
    // backgroundColor: theme.palette.background.paper,
    // padding: 100,

    // borderRadius: '25px',
    [theme.breakpoints.down('sm')]: {
        margin: 0,
        padding: 0,
        paddingTop: 0,
        justifyContent: 'start',
        alignItems: 'start',
        // color: '#FFFFFF',
    },
}));
