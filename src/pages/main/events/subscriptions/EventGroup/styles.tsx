import { Box, styled } from '@mui/material';

import { StadiumEventStatusEnum, TransactionStatusEnum } from '@/graphql/types';

export const StadiumEventStatus = styled(Box)<{
    status?: StadiumEventStatusEnum | 'CANCELED';
}>(({ theme, status }) => {
    let Color: string = '#B42318';
    switch (status) {
        case 'ACTIVE':
            Color = 'green';
            break;
        case 'INACTIVE':
            Color = '#F29339';
            break;
        case 'CANCELED':
            Color = '#B42318';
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
export const StadiumTranspactionStatus = styled(Box)<{
    status?: TransactionStatusEnum;
}>(({ theme, status }) => {
    let Color: string = '#B42318';
    switch (status) {
        case 'SUCCEDED':
            Color = 'green';
            break;
        case 'FAILED':
            Color = '#B42318';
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
