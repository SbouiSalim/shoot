import { Components, PaletteMode } from '@mui/material';

export const textFieldOverrides = (
    mode?: PaletteMode,
): Pick<Components, 'MuiTextField'> => {
    return {
        MuiTextField: {
            variants: [
                {
                    props: { variant: 'outlined', size: 'medium' },
                    style: {
                        '& label': {
                            height: '44px',
                            fontSize: 16,
                        },
                        '& .MuiOutlinedInput-root': {
                            fontSize: 16,
                            height: '44px',
                        },
                    },
                },
                {
                    props: { variant: 'outlined', size: 'small' },
                    style: {
                        '& label': {
                            fontSize: 14,
                        },
                        '& .MuiOutlinedInput-root': {
                            height: '44px',
                            fontSize: 14,
                        },
                    },
                },
            ],
            styleOverrides: {
                root: () => {
                    return {
                        input: {
                            '&:-webkit-autofill': {
                                WebkitBoxShadow: `0 0 0 100px ${
                                    mode === 'dark' ? '#1C1C1C' : '#FFFFFF'
                                } inset`,
                                border: `1px solid  ${mode === 'dark' ? '#1C1C1C' : '#FFFFFF'}`,
                                borderRadius: '0px',
                                WebkitTextFillColor:
                                    mode === 'dark' ? 'white' : 'black',
                            },
                        },
                        '& .MuiOutlinedInput-root': {
                            '& > input': {},
                            '& fieldset': {
                                border: '1px solid #3A3A3A',
                                borderRadius: '8px',
                            },
                            // hover state
                            '&:hover fieldset': {},
                            // focused state
                            '&.Mui-focused fieldset': {},
                            '&.Mui-disabled': {},
                            '& .MuiInputAdornment-root': {
                                '& svg': {
                                    color: '#767676',
                                },
                            },
                        },
                        // change text color when input is disabled
                        '& .MuiOutlinedInput-input': {
                            '&.Mui-disabled': {
                                cursor: 'not-allowed',
                            },
                        },
                    };
                },
            },
        },
    };
};
