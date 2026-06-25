import { styled } from '@mui/material';

import { Column } from '@/components';
import { Images } from '@/constants';

export const Main = styled(Column)(({ theme }) => ({
    display: 'flex',
    backgroundColor: theme.palette.background.paper,
    padding: 25,
    flex: 1,
    [theme.breakpoints.down('md')]: {
        backgroundImage: `url(${Images.stadium})`,
        minHeight: '100dvh',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        justifyContent: 'start',
        paddingTop: '30px',
        backgroundSize: 'cover',
    },
    [theme.breakpoints.down('sm')]: {
        margin: 0,
        minHeight: '100dvh',
        justifyContent: 'space-between',
    },
}));
export const MainLayout = styled(Column)(({ theme }) => ({
    backgroundImage: `url(${Images.backgroundAuth})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    justifyContent: 'start',
    backgroundSize: 'cover',
    // minHeight: '100dvh',
    padding: 25,
    flex: 1,
    [theme.breakpoints.down('sm')]: {
        margin: 0,
        paddingTop: 30,
        minHeight: '100dvh',
    },
}));
