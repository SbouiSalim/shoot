import { styled } from '@mui/material';

import { PresenceStatus } from './types';

import { Button } from '@/components';

export const PresenceStatusBtn = styled(Button)<{
    status?: PresenceStatus;
}>(({ theme, status }) => {
    let background: string = '#B42318';
    switch (status) {
        case 'PRESENT':
            background = 'green';
            break;
        case 'ABSENT':
            background = '#B42318';
            break;
        case 'LEAVE':
            background = 'orange';
            break;
        default:
            background = 'grey';
            break;
    }

    return {
        color: theme.palette.mode === 'dark' ? '#262626' : '#EAEAEA',
        backgroundColor: background,
        borderRadius: '50%',
        width: 30,
        height: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        minWidth: 0,
        cursor: 'pointer',
        '&:hover': {
            backgroundColor:
                theme.palette.mode === 'dark'
                    ? `dark${background}`
                    : 'darkorange',
        },
    };
});
