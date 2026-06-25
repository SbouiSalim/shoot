import { HeadTableProps } from './headTable/headTable.types';

type PartialHeadTableProps<T> = Omit<
    HeadTableProps<T>,
    'order' | 'orderBy' | 'height' | 'onRequestSort'
>;

export type DataTableProps<T> = PartialHeadTableProps<T> & {
    loading?: boolean;
    data?: Array<T>;
    rowHeight?: number;
    page?: number;
    limit?: number | null;
    Title?: string;
    count?: number | undefined;
    pageCount?: number | undefined;
    hidePagination?: boolean;
    hideHeadTable?: boolean;
    showEmptyRows?: boolean;
    customHeader?: JSX.Element | null;
    renderListEmpty?: () => React.ReactNode;
    renderItem: (params: {
        item: T;
        index: number;
        selected: boolean;
    }) => React.ReactNode;
    onChangePage?: (page: number) => void;
    sortFields?: Array<string>;
    onRequestSort?: (params: {
        orderBy: 'desc' | 'asc';
        property: keyof T;
    }) => void;
    rowCount?: string | number;
    numSelected?: string | number;
    onSelectAllClick?: (el: string) => void;
};
