import { Box, styled } from '@mui/material';

export const ImageContainerAnimated = styled(Box)<{
    transitionSeconds?: number;
}>(({ transitionSeconds = 0.5 }) => ({
    position: 'relative',
    overflow: 'hidden',
    display: 'block',
    width: '100%',
    height: '100%',

    '& img': {
        transition: `transform ${transitionSeconds}s ease-in-out`,
        display: 'block',
    },

    '&:hover': {
        '& img': {
            transform: 'scale(1.1)',
        },
    },
}));
