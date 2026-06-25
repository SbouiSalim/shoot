import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

import { SxProps, TextFieldProps, Theme } from '@mui/material';

export type InputProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = TextFieldProps & {
    name: TName;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    label?: string;
    placeholder?: string;
    margin?: number | string;
    background?: string;
    minWidth?: number | string;
    maxWidth?: number | string;
    width?: number | string;
    height?: number | string;
    borderRadius?: number | string;
    fullWidth?: boolean;
    noHelperTextSpace?: boolean;
    multiline?: boolean;
    variant?: 'filled' | 'standard' | 'outlined';
    maxLength?: number;
    minLength?: number;
    rows?: number;
    type?: React.HTMLInputTypeAttribute;
    endAdornment?: React.ReactNode;
    startAdornment?: React.ReactNode;
    disabled?: boolean;
    helperText?: string | null;
    isError?: boolean;
    min?: number;
    max?: number;
    required?: boolean;
    autoFocus?: boolean;
    ltr?: boolean;
    dir?: 'rtl' | 'ltr' | 'auto';
    sx?: SxProps<Theme>;
};
