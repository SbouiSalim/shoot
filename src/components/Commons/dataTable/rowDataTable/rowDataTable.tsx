/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC, memo, useState } from 'react';

import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import {
    Box,
    Chip,
    Collapse,
    IconButton,
    TableCell,
    TableRow,
} from '@mui/material';

import { CustomTableCell } from './rowDataTable.styles';
import { ItemRowDataTableProps, RowDataTableProps } from './rowDataTable.types';

import { Image } from '../../Image';

const RowDataTable: FC<RowDataTableProps> = memo((props) => {
    const {
        fields,
        subData,
        onClickItemRow,
        onClickSubItemRow,
        direction,
        selected,
        columnName,
        minHeight,
        defaultPointer,
        active = false,
    } = props;
    const [open, setOpen] = useState(false);

    //functions

    //render
    const renderItem = (item: ItemRowDataTableProps, row?: any) => {
        if (typeof item.isVisible === 'boolean' && !item.isVisible) {
            return null;
        }
        if (item.type === 'text') {
            return item.label ?? row?.[item.name ?? ''] ?? '';
        } else if (item.type === 'image') {
            return (
                <Image
                    src={item.src}
                    width={item.width || 40}
                    height={item.height || 40}
                    mr={item.marginRight || 0}
                    ml={item.marginLeft || 0}
                    borderRadius={4}
                    alt="image"
                />
            );
        } else if (item.type === 'status') {
            return (
                <Chip
                    label={item.label}
                    avatar={item.icon || undefined}
                    variant={item.variant}
                    style={{
                        backgroundColor: item.color || 'transparent',
                        color: item.textColor,
                        minWidth: item.minWidth,
                        borderRadius: item.borderRadius,
                        display: 'inline-grid',
                    }}
                    onClick={item.onClick}
                />
            );
        } else if (item.type === 'reactNode') {
            if (typeof item.isVisible === 'boolean' && !item.isVisible) {
                return null;
            }
            return item.node;
        } else if (item.type === 'actions') {
            return (
                <Box display="flex" justifyContent="flex-end">
                    {item.buttons.map((item, index) => {
                        if (item.icon) {
                            return (
                                <IconButton
                                    key={index}
                                    size="small"
                                    disabled={item.disable}
                                    onClick={async (e) => {
                                        e.stopPropagation();
                                        if (item.onClick) {
                                            item.onClick(row);
                                        }
                                    }}
                                >
                                    {item.icon}
                                </IconButton>
                            );
                        } else {
                            return item.btn;
                        }
                    })}
                </Box>
            );
        } else if (item.type === 'accordion') {
            return (
                <IconButton
                    aria-label="expand row"
                    size="small"
                    onClick={(e) => {
                        e.stopPropagation();
                        setOpen(!open);
                    }}
                >
                    {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                </IconButton>
            );
        }
    };
    const renderSubFields = () => {
        if (!subData) return;
        return (
            <TableRow
                hover
                selected={selected}
                sx={{ display: !open ? 'none' : undefined }}
                style={{ cursor: defaultPointer ? 'default' : 'pointer' }}
            >
                <TableCell sx={{ padding: 0 }} colSpan={fields!.length}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Box display="flex" flexDirection="column">
                            {subData.data.map((element: any, index) => (
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    key={index}
                                >
                                    {subData.subFields.map((item, i) => (
                                        <Box
                                            onClick={() =>
                                                !!onClickSubItemRow &&
                                                onClickSubItemRow(element)
                                            }
                                            key={i}
                                            minWidth={item.minWidth}
                                            p="8px 16px"
                                        >
                                            {renderItem(item, element)}
                                        </Box>
                                    ))}
                                </Box>
                            ))}
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        );
    };

    return (
        <>
            <TableRow
                component="tr"
                selected={selected}
                onClick={onClickItemRow}
                tabIndex={-1}
                className={`cursor-default  ${
                    active ? 'bg-secondary/10' : 'hover:bg-secondary/5'
                }`}
            >
                {fields!.map((item, index) => (
                    <CustomTableCell
                        key={index}
                        component="th"
                        align={item?.align || 'left'}
                        sx={{
                            cursor: defaultPointer ? 'default' : 'pointer',
                            ...(item?.name === columnName
                                ? { direction: direction }
                                : {}),
                            height: minHeight,
                        }}
                    >
                        {renderItem(item, index)}
                    </CustomTableCell>
                ))}
            </TableRow>
            {renderSubFields()}
        </>
    );
});

export { RowDataTable };
