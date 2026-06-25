import { useEffect, useState } from 'react';

export const useDebounce = (
    value: string | number,
    delay = 1000,
): string | number => {
    const [debouncedValue, setDebouncedValue] = useState<string | number>(
        value,
    );

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);

        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]);

    return debouncedValue;
};
