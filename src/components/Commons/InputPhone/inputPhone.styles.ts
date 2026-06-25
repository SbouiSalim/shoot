import { styled } from '@mui/system';

import { MuiTelInput, MuiTelInputProps } from 'mui-tel-input';

export const TextFieldInput = styled(MuiTelInput)<
    MuiTelInputProps & { background?: string }
>(({ background }) => ({
    '& .MuiFilledInput-root': {
        background: background,
    },
}));
