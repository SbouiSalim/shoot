/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback } from 'react';

import { useSearchParams } from 'react-router-dom';

type QueryParams = Record<string, any>;

export const useQueryUpdate = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    return useCallback(
        (params: QueryParams) => {
            if (!params) return;

            const newSearchParams = new URLSearchParams(searchParams);
            Object.entries(params).forEach(([key, value]) => {
                if (value === null || value === undefined) {
                    newSearchParams.delete(key);
                } else {
                    newSearchParams.set(key, value.toString());
                }
            });

            setSearchParams(newSearchParams);
        },
        [searchParams, setSearchParams],
    );
};
