import { Components } from '@mui/material';

export const tableOverrides = (): Components => ({
    MuiTable: {
        styleOverrides: {
            root: {
                borderCollapse: 'separate',
                borderSpacing: '0',
            },
        },
    },
    MuiTableHead: {
        styleOverrides: {
            root: {
                th: {
                    borderRadius: 0,
                    ':first-of-type': {
                        borderStartStartRadius: '10px !important',
                        borderEndStartRadius: '10px !important',
                    },
                    ':last-child': {
                        borderStartEndRadius: '10px !important',
                        borderEndEndRadius: '10px !important',
                    },
                    boxShadow: 'none !important',
                    border: 'none !important',
                },
            },
        },
    },
    MuiTableRow: {
        styleOverrides: {
            root: {
                borderRadius: '0 !important',
            },
        },
    },
    MuiTableCell: {
        styleOverrides: {
            root: {
                padding: '0px 16px',
                height: 60,
                borderRadius: '0 !important',
            },
        },
    },
    MuiPaginationItem: {
        styleOverrides: {
            root: {
                background: '#fff',
            },
            ellipsis: {
                background: 'transparent',
            },
        },
    },
});

export const overridesPaginationItem = (): Pick<
    Components,
    'MuiPaginationItem'
> => ({
    MuiPaginationItem: {
        styleOverrides: {
            root: {},
            ellipsis: {},
        },
    },
});
