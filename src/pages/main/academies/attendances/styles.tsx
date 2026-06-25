import { Box, styled } from '@mui/material';

import { AcademyPresenceStatus } from '@/graphql/types';

export const AttendanceStatus = styled(Box)<{
    status?: AcademyPresenceStatus;
}>(({ theme, status }) => {
    let color: string = '#B42318';
    switch (status) {
        case 'PRESENT':
            color = 'green';
            break;
        case 'LEAVE':
            color = 'orange';
            break;
        case 'ABSENT':
            color = '#B42318';
            break;
    }

    return {
        background: theme.palette.mode === 'dark' ? '#262626' : '#EAEAEA',
        color: color,
        padding: '2px',
        height: '22px',
        borderRadius: '16px',
        minWidth: '86px',
        textAlign: 'center',
    };
});
