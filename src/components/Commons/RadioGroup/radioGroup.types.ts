import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

import { RadioGroupProps as OldType } from '@mui/material';

export type RadioGroupProps<
    T,
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = OldType & {
    name: TName;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    label?: string;
    margin?: number | string;
    color?:
        | 'error'
        | 'default'
        | 'primary'
        | 'secondary'
        | 'success'
        | 'info'
        | 'warning';
    fullWidth?: boolean;
    data: Array<T>;
    disabled?: boolean;
    required?: boolean;
    getOptionValue: (item: T) => string | number;
    getOptionLabel: (item: T) => string | number;
    row?: boolean | undefined;
};
