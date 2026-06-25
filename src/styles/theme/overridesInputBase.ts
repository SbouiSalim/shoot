import { Components } from '@mui/material';

export const overridesInputBase = (): Pick<Components, 'MuiInputBase'> => ({
    MuiInputBase: {
        styleOverrides: {
            root: {
                // '&.MuiInputBase-root': {
                //     // height: '44px',
                //     // background: '#252525',
                //     // borderColor: '#252525',
                // },
                borderRadius: 5,
                '&.MuiInputBase-root:before': {
                    borderBottom: 'none',
                },
                '&.MuiFilledInput-root .Mui-disabled': {
                    backgroundColor: '#282828',
                },
            },
        },
    },
});
