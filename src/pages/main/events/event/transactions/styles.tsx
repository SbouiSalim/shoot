import { Box, styled } from '@mui/material';

import { TransactionStatusEnum } from '@/graphql/types';

export const TransactionStatus = styled(Box)<{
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
