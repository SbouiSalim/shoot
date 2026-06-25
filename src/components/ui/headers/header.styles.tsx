import { AppBar, AppBarProps } from '@mui/material';
import { styled } from '@mui/material/styles';

export const CustomAppBar = styled(AppBar)<AppBarProps>(({ theme }) => ({
    background:
        theme.palette.mode === 'dark' ? theme.palette.background.paper : '#FFF',
    border: 'none',
    boxShadow: 'none',
    borderRadius: 0,
    zIndex: 5,
    padding: '0 0 0 0',
    width: '100%',
    color: 'black',
}));
