import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

export type CheckboxGroupProps<
    T,
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    name: TName;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    label?: string;
    margin?: number | string;
    fullWidth?: boolean;
    data: Array<T>;
    getOptionValue: (item: T) => string | number;
    getOptionLabel: (item: T) => string | number;
};
