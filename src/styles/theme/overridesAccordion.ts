import { Components } from '@mui/material';

export const overridesAccrodion = (): Pick<Components, 'MuiAccordion'> => ({
    MuiAccordion: {
        styleOverrides: {
            root: {
                boxShadow: 'none',
                '&:last-of-type': {
                    borderRadius: 0,
                    maxWidth: '869px',
                },
                '&::before': {
                    backgroundColor: 'transparent',
                },
            },
        },
    },
});
