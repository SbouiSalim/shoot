import { Components, PaletteMode } from '@mui/material';

export const overridesChip = (
    mode: PaletteMode,
): Pick<Components, 'MuiChip'> => ({
    MuiChip: {
        styleOverrides: {
            root: {
                borderRadius: 5,
                width: 74,
                height: 26,
            },
            outlined: {
                color: mode === 'dark' ? '#FFF' : '#000000',
            },
            filled: {
                color: mode === 'dark' ? '#000000' : '#fff',
            },
        },
    },
});
