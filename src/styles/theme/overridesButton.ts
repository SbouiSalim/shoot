import { PaletteMode } from '@mui/material';

export const overridesButton = (mode: PaletteMode) => ({
    MuiButton: {
        variants: [
            {
                props: { variant: 'pill' },
                style: {
                    borderRadius: '50px',
                    borderColor: '#363636',
                    color: mode === 'dark' ? '#FFF' : '#000',
                    padding: '10px 16px 10px 16px',
                    margin: '20px 0 0 20px',
                    backgroundColor: 'transparent',
                    boxShadow:
                        mode === 'dark'
                            ? '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 5px 8px 0px rgba(0,0,0,0.14), 0px 1px 14px 0px rgba(0,0,0,0.12)'
                            : '0px 2px 4px -1px rgba(0, 0, 0, 0.1), 0px 4px 6px 0px rgba(0, 0, 0, 0.08), 0px 1px 10px 0px rgba(0, 0, 0, 0.06)',
                },
            },
        ],
        styleOverrides: {
            root: {
                textTransform: 'none',
                '&.Mui-disabled': {
                    color: '#0000001C', // Adjusting color for disabled state
                },
            },
            outlined: {
                '&:hover': {
                    backgroundColor: 'rgba(25, 118, 210, 0.04)',
                },
            },
            contained: {
                color: mode === 'light' ? '#FFF' : '#000',
            },
            pill: {
                borderRadius: '32px',
                color: '#fff',
            },
        },
    },
    MuiIconButton: {
        variants: [
            {
                props: { color: 'error' },
                style: {
                    color: '#d32f2f',
                    '&.Mui-disabled': {
                        color: mode === 'dark' ? '#2D2D2D' : '#E0E0E0',
                    },
                },
            },
            {
                props: { color: 'success' },
                style: {
                    color: mode === 'dark' ? '#66bb6a' : '#388e3c',
                    '&.Mui-disabled': {
                        color: mode === 'dark' ? '#2D2D2D' : '#E0E0E0',
                        cursor: '',
                    },
                },
            },
        ],
        styleOverrides: {
            root: {
                color: mode === 'dark' ? '#ffffff' : '#0F0F10', // Default color
                '&.Mui-disabled': {
                    color: mode === 'dark' ? '#2D2D2D' : '#E0E0E0',
                },
            },
        },
    },

    MuiLoadingButton: {
        styleOverrides: {
            root: {
                textTransform: 'none',
            },
            contained: {
                backgroundColor: mode === 'dark' ? '#AFEA01' : '#71B600',
                '&:hover': {
                    backgroundColor: mode === 'dark' ? '#98a918' : '#6a8012',
                },
            },
            outlined: {
                color: mode === 'dark' ? '#FFF' : '#000000',
                borderColor: mode === 'dark' ? '#AFEA01' : '#71B600',
                '&:hover': {
                    backgroundColor: mode === 'dark' ? '#2D2D2D' : '#E0E0E0',
                },
            },
            loading: {
                backgroundColor: '#0000001C',
            },
        },
    },
});
