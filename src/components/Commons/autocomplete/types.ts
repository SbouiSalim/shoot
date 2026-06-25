import { FieldPath, FieldValues } from 'react-hook-form';

import { Theme } from '@mui/material';
import { SxProps } from '@mui/system';

export type AutocompleteProps<
    T,
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    name: TName;
    inputName: string;
    options: Array<T>;
    getOptionLabel: (option: T) => string;
    getOptionValue: (option: T) => string;
    inputLabel?: string;
    inputPlaceholder?: string;
    inputVariant?: 'outlined' | 'filled' | 'standard';
    inputMargin?: 'none' | 'dense' | 'normal';
    inputFullWidth?: boolean;
    disabled?: boolean;
    loading?: boolean;
    multiple?: false;
    freeSolo?: false;
    autoComplete?: boolean;
    autoHighlight?: boolean;
    clearOnBlur?: boolean;
    clearOnEscape?: boolean;
    disableClearable?: false;
    disableCloseOnSelect?: boolean;
    disablePortal?: boolean;
    filterSelectedOptions?: boolean;
    selectOnFocus?: boolean;
    sx?: SxProps<Theme>;
    width?: string | number;
    height?: string | number;
};
