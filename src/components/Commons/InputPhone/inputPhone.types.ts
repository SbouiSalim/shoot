import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

import { CountryCode } from 'libphonenumber-js';

export type InputProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    name: TName;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    label?: string;
    placeholder?: string;
    margin?: number | string;
    minWidth?: number | string;
    width?: number | string;
    fullWidth?: boolean;
    rows?: number;
    endAdornment?: React.ReactNode;
    startAdornment?: React.ReactNode;
    disabled?: boolean;
    helperText?: string | null;
    isError?: boolean;
    background?: string;
    onlyCountries?: CountryCode[];
    variant?: 'standard' | 'outlined' | 'filled';
    defaultCountry?: string;
    required?: boolean;
    noHelperTextSpace?: boolean;
    size?: 'small' | 'medium';
};
