export type PaginationsProps = {
    pageCount?: number;
    page: number;
    onChangePage: (page: number) => void;
};
export type TablePaginationsProps = {
    count: number;
    page: number;
    rowsPerPage: number;
    onChange: (
        event: React.MouseEvent<HTMLButtonElement> | null,
        page: number,
    ) => void;
    handleChangeRowsPerPage: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => void;
};
