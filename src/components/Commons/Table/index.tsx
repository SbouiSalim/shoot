/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Box,
    Chip,
    IconButton,
    Table as MuiTable,
    Pagination,
    Paper,
    Skeleton,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    TableSortLabel,
    Tooltip,
    Typography,
} from '@mui/material';

import { getSortLabelSx, StyledTableCell } from './styles';

import { AlignType, ColumnConfig, DataTableProps, WrapType } from './types';

import { Image, Row } from '@/components';
import { Images } from '@/constants';
import { useQueryParams, useQueryUpdate, useTranslation } from '@/hooks';

const HEIGHT_ROW = 42;

function Table<T extends Record<string, any>>(props: DataTableProps<T>) {
    const {
        columns,
        loading,
        data = [],
        rowHeight = HEIGHT_ROW,
        hidePagination,
        count,
        title,
        showEmptyRows = false,
        renderListEmpty,
        Index,
        onRowClick,
        showIndex,
        search,
    } = props;

    const { t, i18n } = useTranslation('Components');
    const updateQuery = useQueryUpdate();
    const queryParams = useQueryParams();

    // Use Index to create unique parameter names for each table instance
    const pageParam = `page${Index || ''}`;
    const limitParam = `limit${Index || ''}`;
    const sortFieldParam = `sortField${Index || ''}`;
    const sortOrderParam = `sortOrder${Index || ''}`;

    // Get values from query params with proper fallbacks
    const page = +(queryParams[pageParam] || 1);
    const limit = +(queryParams[limitParam] || 10);
    const sortField = queryParams[sortFieldParam];
    const sortOrder = queryParams[sortOrderParam] || 'asc';

    const handleLimitChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newLimit = parseInt(event.target.value, 10);
        updateQuery({
            [limitParam]: newLimit,
            [pageParam]: 1,
        });
    };

    const handleRequestSort = (
        property: keyof T | undefined,
        sortKey?: string,
    ) => {
        const isAsc =
            sortField === (sortKey || property) && sortOrder === 'asc';
        updateQuery({
            [sortFieldParam]: (sortKey || property || '').toString(),
            [sortOrderParam]: isAsc ? 'desc' : 'asc',
            [pageParam]: 1,
        });
    };

    const handleChangePage = (
        _: React.MouseEvent<HTMLButtonElement, MouseEvent> | null,
        newPage: number,
    ) => {
        updateQuery({
            [pageParam]: newPage + 1,
            [limitParam]: limit,
        });
    };

    const handlePaginationChange = (
        _: React.ChangeEvent<unknown>,
        newPage: number,
    ) => {
        updateQuery({
            [pageParam]: newPage,
            [limitParam]: limit,
        });
    };

    const handleCellClick = (
        e: React.MouseEvent,
        row: T,
        column: ColumnConfig<T>,
    ) => {
        e.stopPropagation();
        if (column.onCellClick) {
            column.onCellClick(row);
        } else if (onRowClick) {
            onRowClick(row);
        }
    };

    const handleRowClick = (row: T) => {
        if (onRowClick) {
            onRowClick(row);
        }
    };

    const renderCell = (column: ColumnConfig<T>, row: T) => {
        const value = column.field ? (row[column.field] as any) : row;

        if (loading || value === undefined) {
            return (
                <Skeleton
                    animation="wave"
                    width={column.minWidth || '100%'}
                    height={20}
                />
            );
        }

        switch (column.type) {
            case 'text':
                return (
                    <Box sx={{ opacity: column.disabled ? 0.5 : 1 }}>
                        {column.format
                            ? column.format(value)
                            : (value as string)}
                    </Box>
                );

            case 'image':
                return (
                    <Box sx={{ opacity: column.disabled ? 0.5 : 1 }}>
                        <Image
                            alt={
                                typeof column.alt === 'function'
                                    ? column.alt(row)
                                    : column.alt || 'table-image'
                            }
                            src={
                                column.valueKey && typeof value === 'object'
                                    ? value?.[column.valueKey]
                                    : value || Images.noData
                            }
                            width={column.width || 40}
                            height={column.height || 40}
                            borderRadius={column.borderRadius || 4}
                            objectFit="contain"
                        />
                    </Box>
                );

            case 'status':
                return (
                    <Box sx={{ opacity: column.disabled ? 0.5 : 1 }}>
                        <Chip
                            label={
                                column.format
                                    ? column.format(value)
                                    : (value as string)
                            }
                            variant={column.variant || 'filled'}
                            sx={{
                                backgroundColor: column.getColor?.(value),
                                color: column.getTextColor?.(value),
                                borderRadius: column.getBorderRadius?.(value),
                                minWidth: column.minWidth,
                            }}
                            onClick={
                                column.onClick && !column.disabled
                                    ? (e: React.MouseEvent) =>
                                          column.onClick!(e, row)
                                    : undefined
                            }
                        />
                    </Box>
                );

            case 'actions':
                return (
                    <Box
                        display="flex"
                        justifyContent="flex-end"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {column.getActions(row).map((action, index) => (
                            <Tooltip key={index} title={action.tooltip || ''}>
                                <span>
                                    <IconButton
                                        size="small"
                                        disabled={
                                            column.disabled || action.disabled
                                        }
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            action.onClick(row);
                                        }}
                                        sx={{
                                            '&.Mui-disabled': {
                                                '& svg': {
                                                    color: 'text.disabled',
                                                },
                                            },
                                        }}
                                    >
                                        {action.icon}
                                    </IconButton>
                                </span>
                            </Tooltip>
                        ))}
                    </Box>
                );

            case 'node':
                return (
                    <Box sx={{ opacity: column.disabled ? 0.5 : 1 }}>
                        {column.render(row)}
                    </Box>
                );

            case 'accordion':
                return null;

            default:
                return value && typeof value === 'object'
                    ? JSON.stringify(value)
                    : String(value);
        }
    };

    // Only show empty rows if explicitly requested and we're not on the last page
    const isLastPage = +page > (count || 0);
    const emptyRows =
        !isLastPage && showEmptyRows ? Math.max(0, limit - data.length) : 0;

    const renderHeader = () => (
        <>
            {(title || search) && (
                <Row
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ p: 2 }}
                >
                    {title && <Typography variant="h6">{title}</Typography>}
                    {search && <Box sx={{ width: '300px' }}>{search}</Box>}
                </Row>
            )}
        </>
    );

    if (data.length === 0 && !loading) {
        if (renderListEmpty) {
            return (
                <Paper>
                    {renderHeader()}
                    {renderListEmpty()}
                </Paper>
            );
        }
        return (
            <Paper>
                {renderHeader()}
                <Box sx={{ p: 3, textAlign: 'center' }}>
                    <Box
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        gap={2}
                    >
                        <Image
                            srcAssets="noData"
                            alt="no-data"
                            width={300}
                            height={300}
                        />
                        <Typography variant="subtitle1">
                            {t('NoData')}
                        </Typography>
                    </Box>
                </Box>
            </Paper>
        );
    }

    const getAlignment = (align?: AlignType) => {
        if (!align) return i18n.language === 'ar' ? 'right' : 'left';
        if (align === 'start') return i18n.language === 'ar' ? 'right' : 'left';
        if (align === 'end') return i18n.language === 'ar' ? 'left' : 'right';
        return align;
    };

    const getWrapStyle = (
        wrap?: WrapType,
        minWidth?: number,
        sortable?: boolean,
    ) => {
        const baseStyle = {
            minWidth,
            cursor: sortable ? 'pointer' : 'default',
        };

        switch (wrap) {
            case 'nowrap':
                return {
                    ...baseStyle,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                };
            case 'ellipsis':
                return {
                    ...baseStyle,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                };
            default:
                return {
                    ...baseStyle,
                    whiteSpace: 'normal',
                    overflow: 'hidden',
                };
        }
    };

    return (
        <Paper>
            {renderHeader()}
            <TableContainer>
                <MuiTable>
                    <TableHead>
                        <TableRow style={{ height: rowHeight }}>
                            {showIndex && (
                                <TableCell
                                    align={getAlignment('center')}
                                    sx={getWrapStyle('nowrap', 50)}
                                >
                                    #
                                </TableCell>
                            )}
                            {columns.map((column, index) => (
                                <TableCell
                                    key={index}
                                    align={getAlignment(column.headerAlign)}
                                    sx={getWrapStyle(
                                        column.wrap,
                                        column.minWidth,
                                        column.sortable,
                                    )}
                                    sortDirection={
                                        sortField === column.field
                                            ? sortOrder
                                            : false
                                    }
                                >
                                    {column.sortable ? (
                                        <TableSortLabel
                                            active={
                                                sortField ===
                                                (column.sortKey || column.field)
                                            }
                                            direction={
                                                sortField ===
                                                (column.sortKey || column.field)
                                                    ? sortOrder
                                                    : 'asc'
                                            }
                                            onClick={() =>
                                                handleRequestSort(
                                                    column.field,
                                                    column.sortKey,
                                                )
                                            }
                                            sx={getSortLabelSx(
                                                i18n.language !== 'en',
                                            )}
                                        >
                                            {column.header}
                                        </TableSortLabel>
                                    ) : (
                                        column.header
                                    )}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            Array.from({ length: limit }).map((_, rowIndex) => (
                                <TableRow
                                    key={`skeleton-${rowIndex}`}
                                    style={{ height: rowHeight }}
                                >
                                    {showIndex && (
                                        <StyledTableCell
                                            align={getAlignment('center')}
                                        >
                                            <Skeleton
                                                animation="wave"
                                                width={20}
                                                height={20}
                                            />
                                        </StyledTableCell>
                                    )}
                                    {columns.map((column, colIndex) => (
                                        <StyledTableCell
                                            key={`skeleton-cell-${colIndex}`}
                                            align={getAlignment(
                                                column.cellAlign,
                                            )}
                                            wrap={column.wrap}
                                        >
                                            <Skeleton
                                                animation="wave"
                                                width={
                                                    column.minWidth || '100%'
                                                }
                                                height={20}
                                            />
                                        </StyledTableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <>
                                {data.map((row, rowIndex) => (
                                    <TableRow
                                        key={rowIndex}
                                        hover
                                        style={{ height: rowHeight }}
                                        onClick={() => handleRowClick(row)}
                                        data-row-id={
                                            row.id ||
                                            row.academy_guardian_id ||
                                            row.academy_participant_id ||
                                            row.stadium_employment_id
                                        }
                                        sx={{
                                            cursor: onRowClick
                                                ? 'pointer'
                                                : 'default',
                                        }}
                                    >
                                        {showIndex && (
                                            <StyledTableCell
                                                align={getAlignment('center')}
                                            >
                                                {(Number(page) - 1) *
                                                    Number(limit) +
                                                    rowIndex +
                                                    1}
                                            </StyledTableCell>
                                        )}
                                        {columns.map((column, colIndex) => (
                                            <StyledTableCell
                                                key={colIndex}
                                                align={getAlignment(
                                                    column.cellAlign,
                                                )}
                                                wrap={column.wrap}
                                                onClick={(e) =>
                                                    handleCellClick(
                                                        e,
                                                        row,
                                                        column,
                                                    )
                                                }
                                                sx={{
                                                    cursor: column.onCellClick
                                                        ? 'pointer'
                                                        : onRowClick
                                                          ? 'pointer'
                                                          : 'default',
                                                    direction: column.direction,
                                                }}
                                            >
                                                {renderCell(column, row)}
                                            </StyledTableCell>
                                        ))}
                                    </TableRow>
                                ))}
                                {showEmptyRows &&
                                    !loading &&
                                    emptyRows > 0 &&
                                    Array.from({ length: emptyRows }).map(
                                        (_, index) => (
                                            <TableRow
                                                key={`empty-${index}`}
                                                style={{ height: rowHeight }}
                                            >
                                                {showIndex && (
                                                    <TableCell
                                                        sx={{ border: 'none' }}
                                                    />
                                                )}
                                                <TableCell
                                                    colSpan={columns.length}
                                                    sx={{ border: 'none' }}
                                                />
                                            </TableRow>
                                        ),
                                    )}
                            </>
                        )}
                    </TableBody>
                </MuiTable>
            </TableContainer>

            {!hidePagination && (
                <Row
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ px: 2, py: 1 }}
                >
                    <TablePagination
                        component="div"
                        count={count || 0}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleLimitChange}
                        page={page - 1}
                        rowsPerPage={limit}
                        rowsPerPageOptions={[5, 10, 20, 30]}
                        sx={{
                            '.MuiTablePagination-actions': {
                                display: 'none',
                            },
                            '.MuiTablePagination-select': {
                                marginRight: 0,
                            },
                        }}
                    />
                    <Pagination
                        count={Math.ceil((count || 0) / limit)}
                        page={page}
                        variant="text"
                        size="small"
                        shape="rounded"
                        boundaryCount={0}
                        siblingCount={3}
                        onChange={handlePaginationChange}
                        showFirstButton
                        showLastButton
                    />
                </Row>
            )}
        </Paper>
    );
}

export { Table };
