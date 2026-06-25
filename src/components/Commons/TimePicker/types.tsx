import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

export type TimePickerProps<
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
    size?: 'small' | 'medium';
    minutesStep?: number;
    fullWidth?: boolean;
    defaultValue?: Date | string;
    minTime?: Date;
    maxTime?: Date;
    value?: Date | string;
    onChange?: (date: string | Date) => void;

    defaultCalendarMonth?: Date;
    background?: string;
};
