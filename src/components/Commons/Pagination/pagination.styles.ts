import { Pagination, PaginationProps } from '@mui/material';
import { styled } from '@mui/system';

export const CustomPagination = styled(Pagination)<PaginationProps>(() => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
}));
