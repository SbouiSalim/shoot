import { Box, styled, TableCell } from '@mui/material';

import { AlignType, WrapType } from './types';

export const StyledTableCell = styled(TableCell, {
    shouldForwardProp: (prop) =>
        !['wrap', 'customAlign'].includes(prop as string),
})<{
    wrap?: WrapType;
    customAlign?: AlignType;
}>(({ wrap }) => ({
    whiteSpace: wrap === 'nowrap' ? 'nowrap' : 'normal',
    overflow: 'hidden',
    textOverflow: wrap === 'ellipsis' ? 'ellipsis' : 'clip',
}));

export const getSortLabelSx = (isRtl: boolean) => ({
    '.MuiTableSortLabel-icon': {
        position: 'absolute',
        right: isRtl ? 'auto' : -18,
        left: isRtl ? -18 : 'auto',
    },
    paddingRight: isRtl ? '0 !important' : '18px !important',
    paddingLeft: isRtl ? '18px !important' : '0 !important',
    position: 'relative',
});

export const PaginationContainer = styled(Box)({
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: 'auto',
});
