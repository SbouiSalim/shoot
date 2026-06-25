import { Paper, styled } from '@mui/material';
import { Box } from '@mui/system';

import { AcademyParticipantStatusEnum } from '@/graphql/types';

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

export const ParticipantStatus = styled(Box)<{
    status?: AcademyParticipantStatusEnum;
}>(({ theme, status }) => {
    let Color: string = '#B42318';
    switch (status) {
        case 'ACTIVE':
            Color = 'green';
            break;
        case 'BLOCKED':
            Color = '#B42318';
            break;
        case 'INACTIVE':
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
