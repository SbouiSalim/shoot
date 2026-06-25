import { Box, styled } from '@mui/material';

const Row = styled(Box)(({ wrap }: { wrap?: boolean }) => ({
    display: 'flex',
    minWidth: '0',
    ...(wrap && { flexWrap: 'wrap' }),
}));

const Column = styled(Box)(({ wrap }: { wrap?: boolean }) => ({
    display: 'flex',
    flexDirection: 'column',
    minWidth: '0',
    ...(wrap && { flexWrap: 'wrap' }),
}));

export { Column, Row };
