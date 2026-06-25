import {
    Box,
    BoxProps,
    FormHelperText,
    FormHelperTextProps,
    styled,
    Typography,
    TypographyProps,
} from '@mui/material';

export const LoadingContainer = styled(Box)<BoxProps>({
    position: 'absolute',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    padding: 8,
    left: 0,
    right: 0,
    bottom: 0,
    background:
        'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.50) 50%, rgba(0,0,0,0.2) 100%);',
});

export const FormHelper = styled(FormHelperText)<FormHelperTextProps>({
    margin: '3px 14px 0 14px',
});

export const TextZone = styled(Typography)<TypographyProps>(({ theme }) => ({
    fontSize: 12,
    color: theme.palette.primary.main,
    textAlign: 'center',
}));

export const Container = styled(Box)<BoxProps>({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: '2px dashed #00B0A6',
    borderRadius: '5px',
});

export const Input = styled('input')({
    overflow: 'hidden',
});

export const Text = styled(Typography)<TypographyProps>({
    textAlign: 'center',
    lineHeight: 2,
    fontWeight: 500,
    color: '#777777',
});

export const ContainerProgress = styled(Box)(({ theme }) => ({
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing(1),
    background: theme.palette.common.white,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
}));

export const Span = styled('span')<{ size?: number }>(({ size }) => ({
    fontSize: size || 18,
    fontWeight: 400,
    color: '#3E3E3E',
    textAlign: 'center',
    margin: '0 3px',
}));
export const FilesContainer = styled('div')(({ theme }) => ({
    backgroundColor: 'rgba(138, 21, 56, 0.05)',
    border: `2px dashed ${theme.palette.primary.main}`,
    textAlign: 'center',
    cursor: 'pointer',
    borderRadius: 6,
    padding: 12,
    paddingLeft: 30,
    flex: 1,
    paddingRight: 30,
    justifyContent: 'center',
    alignItems: 'center',
}));
