import { styled } from '@mui/material';
import { ListItemButton as MuiListItemButton } from '@mui/material';

export const ListItemButton = styled(MuiListItemButton)(({ theme }) => ({
    // color: 'white',
    borderRadius: 8,
    height: 43,
    padding: 5,
    paddingLeft: 10,
    display: 'flex',
    alignItems: 'center',
    paddingRight: 10,
    margin: '8px ',
    outline: '1px solid grey',
    backgroundColor: theme.palette.action.focus,
    '&:hover': {
        backgroundColor: theme.palette.action.hover,
    },
}));
