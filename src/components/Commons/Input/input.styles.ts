import { TextField, TextFieldProps } from '@mui/material';
import { styled } from '@mui/system';

export const TextFieldInput = styled(TextField)<
    TextFieldProps & { background?: string }
>(({ background }) => ({
    '& .MuiFilledInput-root': {
        background: background,
    },
}));
