import { Box, Paper, styled } from '@mui/material';

import { PaymentStatusEnum } from '@/graphql/types';

export const BoxSearch = styled(Paper)(({ theme }) => ({
    background: theme.palette.background.paper,
    display: 'flex',
    gap: 25,
    flexWrap: 'wrap',
    [theme.breakpoints.down('md')]: {
        flexDirection: 'column',
        gap: 5,
        padding: '12px',
    },
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        gap: 10,
        padding: '12px',
    },
}));
export const AcademyInvoiceStatus = styled(Box)<{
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
        minWidth: '86px',
        textAlign: 'center',
        alignContent: 'center',
    };
});
