/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from 'react';

export type CellTypes =
    | 'text'
    | 'image'
    | 'status'
    | 'actions'
    | 'node'
    | 'accordion';

export type WrapType = 'wrap' | 'nowrap' | 'ellipsis';

export type AlignType = 'start' | 'center' | 'end';

export type BaseColumnConfig<T> = {
    header: string;
    field?: keyof T;
    headerAlign?: AlignType;
    cellAlign?: AlignType;
    sortable?: boolean;
    sortKey?: string;
    minWidth?: number;
    wrap?: WrapType;
    permissions?: string[];
    onCellClick?: (row: T) => void;
    disabled?: boolean;
    direction?: 'rtl' | 'ltr';
};

export type TextColumnConfig<T> = BaseColumnConfig<T> & {
    type: 'text';
    format?: (value: any) => string | number;
};

export type ImageColumnConfig<T> = BaseColumnConfig<T> & {
    type: 'image';
    width?: number;
    height?: number;
    valueKey?: string;
    alt?: string | ((row: T) => string);
    borderRadius?: number | string;
};

export type StatusColumnConfig<T> = BaseColumnConfig<T> & {
    type: 'status';
    variant?: 'filled' | 'outlined';
    getColor?: (value: any) => string;
    getTextColor?: (value: any) => string;
    getBorderRadius?: (value: any) => number | string;
    onClick?: (event: React.SyntheticEvent, row: T) => void;
    format?: (value: any) => string;
};

export type ActionsColumnConfig<T> = BaseColumnConfig<T> & {
    type: 'actions';
    disabled?: boolean;
    getActions: (row: T) => Array<{
        icon: ReactNode;
        onClick: (row: T) => void;
        tooltip?: string;
        disabled?: boolean;
    }>;
};

export type NodeColumnConfig<T> = BaseColumnConfig<T> & {
    type: 'node';
    render: (row: T) => ReactNode;
};

export type AccordionColumnConfig<T> = BaseColumnConfig<T> & {
    type: 'accordion';
    subRows?: (row: T) => Array<T>;
    subColumns?: Array<ColumnConfig<T>>;
};

export type ColumnConfig<T> =
    | TextColumnConfig<T>
    | ImageColumnConfig<T>
    | StatusColumnConfig<T>
    | ActionsColumnConfig<T>
    | NodeColumnConfig<T>
    | AccordionColumnConfig<T>;

export interface DataTableProps<T extends Record<string, any>> {
    title?: string;
    search?: React.ReactNode;
    columns: ColumnConfig<T>[];
    data?: T[];
    loading?: boolean;
    rowHeight?: number;
    hidePagination?: boolean;
    count?: number;
    showEmptyRows?: boolean;
    renderListEmpty?: () => React.ReactNode;
    Index?: number;
    onRowClick?: (row: T) => void;
    showIndex?: boolean;
}
