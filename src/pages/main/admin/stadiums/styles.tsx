import { Box, styled } from '@mui/material';

import { StadiumStatusEnum } from '@/graphql/types';

export const Card = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    borderRadius: 15,
    padding: 20,
}));

export const StadiumStatus = styled(Box)<{
    status?: StadiumStatusEnum;
}>(({ theme, status }) => {
    let Color: string = '#B42318';
    switch (status) {
        case 'ACTIVE':
            Color = 'green';
            break;
        case 'REJECTED':
            Color = '#B42318';
            break;
        case 'IN_REVIEW':
            Color = 'orange';
            break;
        case 'PENDING':
            Color = 'orange';
            break;
        default:
            Color = 'grey';
            break;
    }
    return {
        background: theme.palette.mode === 'dark' ? '#262626' : '#EAEAEA',
        color: Color,
        padding: '2px 15px 2px 15px',
        height: '22px',
        borderRadius: '16px',
        minWidth: '86px',
        textAlign: 'center',
        alignContent: 'center',
    };
});
