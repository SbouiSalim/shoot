import { Box, ButtonGroup, styled } from '@mui/material';

import { Button } from '@/components';

export const StyledButtonGroup = styled(ButtonGroup)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: '8px',
    overflow: 'hidden',
    border: `1px solid ${theme.palette.divider}`,
    width: 'auto',
    '& .MuiButton-root': {
        borderColor: theme.palette.divider,
    },
}));

export const StyledButton = styled(Button)(({ theme }) => ({
    color: theme.palette.text.primary,
    backgroundColor: 'transparent',
    borderColor: theme.palette.divider,
    '&:hover': {
        backgroundColor: theme.palette.action.hover,
    },
    '&.Mui-selected': {
        backgroundColor: theme.palette.action.selected,
        fontWeight: 'bold',
    },
}));

export const Status = styled(Box)<{
    status?: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'ABSENT' | 'PRESENT';
}>(({ theme, status }) => {
    let color = '#B42318';
    switch (status) {
        case 'ACTIVE':
        case 'PRESENT':
            color = 'green';
            break;
        case 'INACTIVE':
        case 'ABSENT':
            color = '#B42318';
            break;
        case 'PENDING':
            color = 'orange';
            break;
        default:
            color = 'grey';
            break;
    }

    return {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: theme.palette.mode === 'dark' ? '#262626' : '#EAEAEA',
        color: color,
        padding: '2px 15px',
        height: '22px',
        borderRadius: '16px',
        minWidth: '86px',
        textAlign: 'center',
        fontSize: '0.875rem',
        fontWeight: 500,
        '&::before': {
            content: '""',
            display: 'inline-block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: color,
            marginRight: '15px',
        },
    };
});
