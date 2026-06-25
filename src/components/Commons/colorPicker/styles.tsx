import { Box, styled } from '@mui/material';

import { MuiColorInput } from 'mui-color-input';

export const ColorPickerContainer = styled(Box)`
    display: flex;
    flex-direction: column;
    padding: 0;
`;
export const ColorInput = styled(MuiColorInput)`
    .MuiOutlinedInput-root {
        overflow: hidden;
        padding: 0 !important;
        width: 56px;
        height: 56px;
    }

    input {
        display: none;
    }
    button {
        border-radius: 10px;
        margin: 0;
        width: 56px;
        height: 56px;
        padding: 0 !important;
        &::after {
            padding: 0 !important;
            background-color: inherit;
            position: absolute;
        }
    }
`;
export const InputContainer = styled(Box)`
    padding: 0 !important;
`;
