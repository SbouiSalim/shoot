import { CustomPagination } from './pagination.styles';
import { PaginationsProps } from './pagination.types';

const Paginations = ({ onChangePage, page, pageCount }: PaginationsProps) => {
    const handleChangePage = (
        _event: React.ChangeEvent<unknown>,
        value: number,
    ) => {
        if (onChangePage) {
            onChangePage(value);
        }
    };

    return (
        <>
            {pageCount ? (
                <CustomPagination
                    count={pageCount}
                    onChange={handleChangePage}
                    variant="outlined"
                    shape="rounded"
                    color="standard"
                    page={page}
                />
            ) : (
                <></>
            )}
        </>
    );
};

export { Paginations };
