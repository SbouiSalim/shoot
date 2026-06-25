import {
    Box,
    ListItemButton as MuiListItemButton,
    Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const MainContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'extended',
})<{ extended: boolean }>(({ theme, extended }) => ({
    width: extended ? '200px' : '60px',
    minWidth: '60px',
    transition: 'width 0.5s ease-in-out',
    background:
        theme.palette.mode === 'dark' ? theme.palette.background.paper : '#FFF',
    borderInlineStart: `2px solid ${theme.palette.primary.light}`,
}));

export const Container = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'extended',
})<{ extended: boolean }>(({ extended }) => ({
    position: 'fixed',
    width: extended ? '200px' : '60px',
    minWidth: '60px',
    transition: 'width 0.5s ease-in-out',
    overflow: 'auto !important',
}));

export const BottomContainer = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'end',
    // position: 'absolute',
    // left: '50%',
    gap: '8px',
    width: '100%',
    height: '100%',
    // bottom: 0,
    // transform: 'translateX(-50%)',
});

export const ListItemButton = styled(MuiListItemButton, {
    shouldForwardProp: (prop) => prop !== 'selected',
})<{ selected?: boolean }>(({ theme, selected }) => ({
    ...(theme.palette.mode === 'dark' && {
        color: selected ? 'black' : 'white',
    }),
    borderRadius: '5px',
    padding: 5,
    paddingLeft: 10,
    paddingRight: 10,
    margin: '5px ',

    [theme.breakpoints.down('md')]: {
        minHeight: '60px',
        maxHeight: '60px',
    },
    ...(selected && {
        backgroundColor: theme.palette.primary.light,
        '&:hover': {
            backgroundColor: theme.palette.primary.dark,
        },
    }),
}));

export const Title = styled(Typography)(({ theme }) => ({
    marginInlineStart: '10px',
    color: theme.palette.text.secondary,
}));
