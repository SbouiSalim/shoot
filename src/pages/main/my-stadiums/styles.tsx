import { Box, IconButton, Paper, styled } from '@mui/material';

import { StadiumStatusEnum } from '@/graphql/types';

export const StatisticsBox = styled(Box)(({ theme }) => ({
    border: '1px solid #2D2D2D',
    flex: 1,
    padding: '30px',
    borderRadius: '10px',
    background: theme.palette.background.paper,
    display: 'flex',
    flexDirection: 'column',
}));

export const Main = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.default,
    padding: 20,
    borderRadius: 15,
    display: 'flex',
    gap: 15,
    flexDirection: 'column',
}));
export const Card = styled(Paper)({
    position: 'relative',
    flex: 1,
    maxWidth: '40vw',
    cursor: 'pointer',
    flexDirection: 'column',
    display: 'flex',
    gap: 8,
    borderRadius: 10,
    padding: 20,
    transition: 'box-shadow 0.3s ease-in-out',
    '&:hover': {
        boxShadow: '0px 0px 5px 1px rgba(127, 127, 127, 0.5)',
        // transform: 'scale(1.01)',
    },
});

export const Tag = styled(Box)<{
    tag?: StadiumStatusEnum;
}>(({ theme, tag }) => {
    let Color: string = '#B42318';
    switch (tag) {
        case 'ACTIVE':
            Color = 'green';
            break;
        case 'BLOCKED':
            Color = '#B42318';
            break;
        case 'PENDING':
            Color = 'orange';
            break;
        case 'REJECTED':
            Color = '#B42318';
            break;
        case 'IN_REVIEW':
            Color = 'orange';
            break;
        case 'UPDATE_REQUESTED':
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

export const DefaultButton = styled(IconButton)({
    background: '#222222C7',
    borderRadius: 25,
    display: 'flex',
    fontWeight: 300,
    gap: 3,
    fontSize: '1rem',
    color: 'white',
    padding: '2px 7px',
    '&:hover': {
        background: '#2F2F2F',
    },
});

export const ImageContainer = styled(Box)({
    height: '400px',
    width: '100%',
    overflow: 'hidden',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
});
