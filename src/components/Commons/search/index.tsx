import React, { useEffect, useState } from 'react';

import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { CircularProgress, InputAdornment, TextField } from '@mui/material';

import {
    useDebounce,
    useQueryParams,
    useQueryUpdate,
    useTranslation,
} from '@/hooks';

type SearchProps = {
    onQueryChange?: (query: string) => void;
    Index?: number;
};

export const Search: React.FC<SearchProps> = ({ onQueryChange, Index }) => {
    const updateQuery = useQueryUpdate();
    const { t } = useTranslation('Components');
    const queryParams = useQueryParams();
    const queryParam = `query${Index || ''}`;
    const initialQuery = queryParams[queryParam] || '';
    const [query, setQuery] = useState<string>(initialQuery);
    const [isLoading, setIsLoading] = useState(false);
    const debouncedQuery = useDebounce(query, 500);

    useEffect(() => {
        const queryString = debouncedQuery.toString();
        if (onQueryChange) {
            onQueryChange(queryString);
        } else {
            updateQuery({ [queryParam]: debouncedQuery || null });
        }
    }, [debouncedQuery, onQueryChange, updateQuery, queryParam]);

    useEffect(() => {
        setIsLoading(query !== debouncedQuery);
    }, [query, debouncedQuery]);

    const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(event.target.value);
    };

    return (
        <TextField
            fullWidth
            onChange={handleQueryChange}
            placeholder={t('Search')}
            value={query}
            variant="outlined"
            InputProps={{
                startAdornment: (
                    <InputAdornment position="start">
                        <SearchRoundedIcon />
                    </InputAdornment>
                ),
                endAdornment: isLoading && (
                    <InputAdornment position="end">
                        <CircularProgress size={20} />
                    </InputAdornment>
                ),
            }}
            sx={{
                '& .MuiOutlinedInput-root': {
                    padding: '8px',
                    height: '45px',
                    borderRadius: '50px',
                },
            }}
        />
    );
};
