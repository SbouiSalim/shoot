/* eslint-disable @typescript-eslint/no-explicit-any */
export type ColumnCell = {
    isVisible?: boolean;
    id?: keyof any;
    label?: string | null | React.ReactNode;
    permissions?: Array<any>;
    align?: 'left' | 'center' | 'right' | 'justify' | 'inherit' | any;
    background?: string;
};
export type Order = 'asc' | 'desc';

export type HeadTableProps<T> = {
    columns?: Array<ColumnCell>;
    order: Order;
    orderBy: any;
    height?: number;
    alignHead?: 'left' | 'center' | 'right' | 'justify' | 'inherit';
    onRequestSort?: (
        event: React.MouseEvent<unknown>,
        property: keyof T,
    ) => void;
    sortFields?: Array<string>;
    rowCount?: string | number;
    numSelected?: string | number;
    onSelectAllClick?: (el: any) => void;
};
