import { Box, IconButton, styled } from '@mui/material';

import { TurfStatusEnum } from '@/graphql/types';

export const TurfStatus = styled(Box)<{
    status?: TurfStatusEnum;
}>(({ theme, status }) => {
    let Color: string = '#B42318';
    switch (status) {
        case 'ACTIVE':
            Color = 'green';
            break;
        case 'DRAFT':
            Color = '#B42318';
            break;
        default:
            Color = 'grey';
            break;
    }
    return {
        background: theme.palette.mode === 'dark' ? '#262626' : '#EAEAEA',
        color: Color,
        padding: '5px 10px',
        borderRadius: '10px',
    };
});
export const DefaultButton = styled(IconButton)({
    gap: 10,
    // backgroundColor: '#88A724',
    borderRadius: 5,
    fontSize: '14px',
    color: 'white',
    transition: 'all 0.3s ease-in-out',
    background: '#222222C7',
    display: 'flex',
    padding: '10px 15px',
    '&:hover': {
        // backgroundColor: '#75991c',
        boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.2)',
        transform: 'scale(1.05)',
    },
});
