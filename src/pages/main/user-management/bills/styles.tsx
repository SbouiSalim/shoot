import { Box, styled } from '@mui/material';

import { PaymentStatusEnum } from '@/graphql/types';

export const BillsStatus = styled(Box)<{
    status?: PaymentStatusEnum;
}>(({ theme, status }) => {
    let Color: string = '#B42318';
    switch (status) {
        case 'PAID':
            Color = 'green';
            break;
        case 'IGNORED':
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
        textAlign: 'center',
        alignContent: 'center',
    };
});
