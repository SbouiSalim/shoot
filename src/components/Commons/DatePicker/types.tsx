import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

export type DatePickerProps<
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
    variant?: 'filled' | 'standard' | 'outlined';
    width?: number | string;
    fullWidth?: boolean;
    minDateTime?: Date;
    minutesStep?: number;
    minDate?: Date;
    maxDateTime?: Date;
    maxDate?: Date;
    defaultCalendarMonth?: Date;
    required?: boolean;

    background?: string;
    size?: 'small' | 'medium';
    onChange?: (date: string | Date) => void;
    value?: Date | string;
    views?: Array<'day' | 'month' | 'year'>;
};
