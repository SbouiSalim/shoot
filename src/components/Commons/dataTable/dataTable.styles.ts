import { Pagination, PaginationItem, PaginationProps } from '@mui/material';
import { styled } from '@mui/system';

export const CustomPagination = styled(Pagination)<PaginationProps>(() => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: '8px 0',
}));

export const CustomPaginationItem = styled(PaginationItem)(({ theme }) => ({
    '&.MuiPaginationItem-root.Mui-selected': {
        backgroundColor: theme.palette.mode === 'dark' ? '#2E2E2E' : '#D0D0D0',
        color: theme.palette.mode === 'dark' ? '#AFEA01' : '#2E7D32',
    },
    '&.MuiPaginationItem-root': {
        backgroundColor: theme.palette.mode === 'dark' ? '#1c1c1c' : '#ffffff',
        borderRadius: '8px',
        color: theme.palette.mode === 'dark' ? '#E6E6E6' : '#333333',
        margin: '0 4px',
        border:
            theme.palette.mode === 'dark'
                ? '1px solid #343434'
                : '1px solid #cccccc',
        padding: '8px 14px',
        height: '36px',
        '&:hover': {
            backgroundColor: theme.palette.mode === 'dark' ? '#666' : '#e0e0e0',
        },
    },
}));
