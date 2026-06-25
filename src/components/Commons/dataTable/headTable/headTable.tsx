import {
    TableCell,
    TableHead,
    TableRow,
    TableSortLabel,
    Typography,
} from '@mui/material';

import { HeadTableProps } from './headTable.types';

function HeadTable<T>(props: HeadTableProps<T>): JSX.Element {
    const {
        alignHead,
        columns,
        order,
        height,
        orderBy,
        onRequestSort,
        sortFields,
    } = props;
    //functions
    const createSortHandler =
        (property: keyof T) => (event: React.MouseEvent<unknown>) => {
            if (onRequestSort) {
                onRequestSort(event, property);
            }
        };

    //render
    return (
        <TableHead
            style={{
                width: '100%',
            }}
        >
            <TableRow
                style={{
                    height,
                    backgroundColor: 'transparent',
                }}
            >
                {columns?.map((headCell, index) => {
                    if (
                        typeof headCell.isVisible === 'boolean' &&
                        !headCell.isVisible
                    )
                        return <TableCell key={index}></TableCell>;

                    return (
                        <TableCell
                            key={index}
                            align={headCell.align || alignHead || 'left'}
                            padding="normal"
                            sortDirection={
                                orderBy === headCell.id ? order : false
                            }
                        >
                            {headCell.label &&
                            sortFields?.some(
                                (field) =>
                                    field.toString() ===
                                    headCell?.id?.toString(),
                            ) ? (
                                <TableSortLabel
                                    active={orderBy === headCell.id}
                                    direction={
                                        orderBy === headCell.id ? order : 'asc'
                                    }
                                    onClick={createSortHandler(
                                        headCell?.id as keyof T,
                                    )}
                                    sx={{ width: 'max-content' }}
                                >
                                    {headCell.label}
                                </TableSortLabel>
                            ) : (
                                <Typography
                                    variant="body1"
                                    whiteSpace={'nowrap'}
                                    fontWeight={700}
                                >
                                    {headCell.label && headCell.label}
                                </Typography>
                            )}
                        </TableCell>
                    );
                })}
            </TableRow>
        </TableHead>
    );
}

export { HeadTable };
