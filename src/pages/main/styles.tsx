import { Box, styled } from '@mui/material';

import bg from '@/Assets/Images/Background.png';

export const MainContainer = styled(Box)(({ theme }) => ({
    justifyContent: 'space-between',
    backgroundColor: '#F7F7F7',
    // backgroundImage: `url(${theme.palette.mode === 'light' ? bgLight : bg})`,
    backgroundImage: `url(${theme.palette.mode === 'dark' && bg})`,
    backgroundSize: '2000px 100%',
    minHeight: '100dvh',
    backgroundRepeat: 'repeat',
    backgroundPosition: 'center-center',
    /*RESPONSIVE*/
    [theme.breakpoints.down('lg')]: {
        backgroundSize: '200% 100%',
        backgroundPosition: 'right',
    },
}));
