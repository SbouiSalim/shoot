import {
    Box,
    BoxProps,
    styled,
    Typography,
    TypographyProps,
} from '@mui/material';

export const Container = styled(Box)<BoxProps>(() => ({
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
}));

export const Title = styled(Typography)<TypographyProps>(() => ({
    fontSize: 20,
    fontWeight: 600,
    color: '#000',
    textAlign: 'center',
}));

export const Message = styled(Typography)<TypographyProps>(() => ({
    fontSize: 18,
    fontWeight: 400,
    color: '#969899',
    textAlign: 'center',
    maxWidth: 600,
}));
