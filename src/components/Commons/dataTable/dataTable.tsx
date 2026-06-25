import { ChangeEvent, Fragment, useMemo, useState } from 'react';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
    Box,
    IconButton,
    Paper,
    Skeleton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Typography,
} from '@mui/material';

import { Images } from '@/constants';
import { getRandomNumber } from '@/helpers';
import { useTheme, useTranslation } from '@/hooks';

import { CustomPagination, CustomPaginationItem } from './dataTable.styles';
import { DataTableProps } from './dataTable.types';
import { HeadTable } from './headTable/headTable';
import { ColumnCell, Order } from './headTable/headTable.types';

import { Column, Image, Row } from '..';

const HEIGHT_ROW = 42;

function DataTable<T>(props: DataTableProps<T>): JSX.Element {
    const {
        columns,
        loading,
        Title,
        data,
        rowHeight,
        hidePagination,
        hideHeadTable,
        alignHead,
        count,
        pageCount,
        showEmptyRows,
        renderListEmpty,
        customHeader,
        renderItem,
        onChangePage,
        onRequestSort,
        sortFields,
        numSelected,
        onSelectAllClick,
        rowCount,
    } = props;
    const [order, setOrder] = useState<Order>('asc');
    const [orderBy, setOrderBy] = useState<keyof T>();
    const {
        t,
        i18n: { language },
    } = useTranslation('Components');
    const page = useMemo(() => (props.page ? props.page : 0), [props.page]);
    const { theme } = useTheme();
    const limit = useMemo(
        () => (typeof props.limit === 'number' ? props.limit : 10),
        [props.limit],
    );

    const handleRequestSort = (
        _event: React.MouseEvent<unknown>,
        property: keyof T,
    ) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
        if (onRequestSort) {
            onRequestSort({ orderBy: isAsc ? 'desc' : 'asc', property });
        }
    };
    const handleChangePage = (
        _event: ChangeEvent<unknown>,
        newPage: number,
    ) => {
        if (onChangePage) {
            onChangePage(newPage);
        }
    };

    const renderHeadTable = () => {
        if (hideHeadTable) return null;

        if (customHeader) return customHeader;

        return (
            <HeadTable
                alignHead={alignHead}
                columns={columns}
                order={order}
                orderBy={orderBy}
                height={height}
                onRequestSort={handleRequestSort}
                sortFields={sortFields}
                numSelected={numSelected}
                onSelectAllClick={onSelectAllClick}
                rowCount={rowCount}
            />
        );
    };
    const renderContent = () => {
        if (loading) {
            return new Array(limit).fill(limit).map((_item, index) => {
                const width = getRandomNumber(50, 100);
                const hasCheckBox = !!onSelectAllClick;
                return (
                    <TableRow key={index} sx={{ whiteSpace: 'nowrap' }}>
                        {hasCheckBox && (
                            <TableCell
                                sx={{ display: 'grid', placeItems: 'center' }}
                            >
                                <Skeleton
                                    animation="wave"
                                    variant="rectangular"
                                    width={20}
                                    height={20}
                                    sx={{ borderRadius: 1 }}
                                />
                            </TableCell>
                        )}
                        {columns?.map((_: ColumnCell, i: number) => (
                            <TableCell key={i}>
                                <Skeleton
                                    animation="wave"
                                    width={`${width}%`}
                                />
                            </TableCell>
                        ))}
                    </TableRow>
                );
            });
        }
        return data?.map((item: T, index: number) => (
            <Fragment key={index}>
                {renderItem({ item, index, selected: true })}
            </Fragment>
        ));
    };

    const renderEmptyRows = () => {
        if (showEmptyRows && !loading && emptyRows > 0) {
            return new Array(emptyRows).fill(emptyRows).map((_, index) => (
                <TableRow key={index} style={{ height }}>
                    <TableCell colSpan={data?.length} />
                </TableRow>
            ));
        }
    };

    const emptyRows =
        page > 0 ? Math.max(0, page * limit - (data?.length || 0)) : 0;
    const height = rowHeight || HEIGHT_ROW;

    if (data?.length === 0 && !loading) {
        return (
            <>
                {renderListEmpty ? (
                    renderListEmpty()
                ) : (
                    <Paper>
                        <Row justifyContent="center" alignItems="center">
                            <Image
                                width={400}
                                src={Images.noData}
                                alt="image"
                            />
                        </Row>
                        <Row justifyContent="center" alignItems="center">
                            <Typography variant="subtitle2">
                                No Data Found!
                            </Typography>
                        </Row>
                    </Paper>
                )}
            </>
        );
    }

    return (
        <Paper sx={{ position: 'relative' }}>
            {!!Title && (
                <>
                    {/* <Box
                        sx={{
                            position: 'absolute',
                            top: 15,
                            paddingX: '10px',
                            borderStartEndRadius: '15px',
                            borderEndEndRadius: '15px',
                            backgroundColor: theme.palette.primary.dark,
                            insetInlineStart: 0,
                        }}
                    > */}
                    <Typography variant="h6" fontWeight={400}>
                        {Title}
                    </Typography>
                    {/* </Box> */}
                    {/* <Box minHeight={30} /> */}
                </>
            )}
            <TableContainer>
                <Table size="medium">
                    {renderHeadTable()}
                    <TableBody>
                        {renderContent()}
                        {renderEmptyRows()}
                    </TableBody>
                </Table>
            </TableContainer>
            {!hidePagination && (
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    width="100%"
                    minWidth={300}
                    sx={{
                        borderBottomRightRadius: '10px',
                        borderBottomLeftRadius: '10px',
                        marginInlineEnd: '8px',
                    }}
                    paddingTop="11px"
                    paddingBottom="11px"
                    bgcolor={theme.palette.background.paper}
                    height="50px"
                >
                    <Box display="flex" alignItems="center">
                        <IconButton
                            onClick={(event) =>
                                handleChangePage(event, page - 1)
                            }
                            disabled={page === 1}
                            sx={{
                                gap: 1,
                                '&:hover': {
                                    backgroundColor: 'transparent',
                                },
                                backgroundColor:
                                    theme.palette.mode === 'dark'
                                        ? '#1c1c1c'
                                        : '#f5f5f5',
                                borderRadius: '8px',
                                // color: '#E6E6E6',
                                marginInlineStart: '8px',
                                border: `1px solid ${theme.palette.mode === 'dark' ? '#343434' : '#E0E0E0'}`,
                                padding: '8px 14px',
                                height: '36px',
                                fontSize: '16px',
                            }}
                        >
                            <Column
                                justifyContent="start"
                                sx={{
                                    transform: `scale(${language === 'en' ? 1 : -1})`,
                                }}
                            >
                                <ArrowBackIcon />
                            </Column>
                            {t('Previous')}
                        </IconButton>
                    </Box>
                    <Box>
                        <CustomPagination
                            count={pageCount || count}
                            page={page}
                            shape="rounded"
                            onChange={handleChangePage}
                            renderItem={(item) => {
                                if (item.type === 'page') {
                                    return <CustomPaginationItem {...item} />;
                                }
                            }}
                        />
                    </Box>
                    <Row alignItems="center">
                        <IconButton
                            onClick={(e) => handleChangePage(e, page + 1)}
                            disabled={
                                page + 1 >
                                (pageCount ||
                                    Math.round(Math.ceil(count! / limit)))
                            }
                            sx={{
                                gap: 1,
                                '&:hover': {
                                    backgroundColor: 'transparent',
                                },
                                marginInlineEnd: '16px',
                                justifyContent: 'flex-end',
                                backgroundColor:
                                    theme.palette.mode === 'dark'
                                        ? '#1c1c1c'
                                        : '#f5f5f5',
                                borderRadius: '8px',
                                border: `1px solid ${theme.palette.mode === 'dark' ? '#343434' : '#E0E0E0'}`,
                                padding: '8px 14px',
                                height: '36px',
                                fontSize: '16px',
                            }}
                        >
                            {t('Next')}
                            <Column
                                justifyContent="start"
                                sx={{
                                    transform: `scale(${language === 'en' ? 1 : -1})`,
                                }}
                            >
                                <ArrowForwardIcon />
                            </Column>
                        </IconButton>
                    </Row>
                </Box>
            )}
        </Paper>
    );
}

export { DataTable };
