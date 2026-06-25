import {
    Pagination,
    PaginationProps,
    styled,
    TableCell,
    TableCellProps,
} from '@mui/material';

export const CustomTableCell = styled(TableCell)<TableCellProps>({
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
});

export const CustomPagination = styled(Pagination)<PaginationProps>({
    width: 'fit-content',
    marginLeft: 'auto',
    marginRight: 0,
    '& .MuiPaginationItem-root': {
        backgroundColor: '#FFF',
        minWidth: 32,
        height: 32,
        borderRadius: 8,
    },
});
