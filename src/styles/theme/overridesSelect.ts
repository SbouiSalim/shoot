import { Components } from '@mui/material';

export const overridesSelect = (): Pick<
    Components,
    'MuiSelect' | 'MuiAutocomplete'
> => ({
    MuiSelect: {
        styleOverrides: {
            select: {
                borderRadius: 5,
                '&.MuiInputBase-root:before': {
                    borderBottom: 'none',
                },
                '&.MuiFilledInput-root .Mui-disabled': {
                    backgroundColor: '#282828',
                },
                '& .MuiSelect-icon': {
                    right: 'unset !important',
                    left: 'unset !important',
                    insetInlineEnd: '3px !important',
                    insetInlineStart: 'auto !important',
                    position: 'absolute !important',
                    top: '50% !important',
                    transform: 'translateY(-50%) !important',
                },
            },
        },
    },
    MuiAutocomplete: {
        styleOverrides: {
            root: {
                '& .MuiInputBase-root': {
                    paddingInlineStart: '8px !important',
                    paddingInlineEnd: '65px !important',
                    padding: '8px !important',
                },
                '& .MuiAutocomplete-input': {
                    paddingInlineStart: '0 !important',
                    paddingInlineEnd: '0 !important',
                },
                '& .MuiAutocomplete-endAdornment': {
                    right: 'unset !important',
                    left: 'unset !important',
                    insetInlineEnd: '3px !important',
                    insetInlineStart: 'auto !important',
                    position: 'absolute !important',
                    top: '50% !important',
                    transform: 'translateY(-50%) !important',
                },
                '& .MuiAutocomplete-clearIndicator': {
                    right: 'unset !important',
                    left: 'unset !important',
                    insetInlineEnd: '30px !important',
                    insetInlineStart: 'auto !important',
                    position: 'absolute !important',
                    top: '50% !important',
                    transform: 'translateY(-50%) !important',
                },
                '& .MuiButtonBase-root.MuiIconButton-root.MuiAutocomplete-popupIndicator':
                    {
                        right: 'unset !important',
                        left: 'unset !important',
                        insetInlineEnd: '3px !important',
                        insetInlineStart: 'auto !important',
                        position: 'absolute !important',
                        top: '50% !important',
                        transform: 'translateY(-50%) !important',
                    },
            },
        },
    },
});
