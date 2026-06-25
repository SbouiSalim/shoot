/* eslint-disable @typescript-eslint/no-explicit-any */
import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

import { Theme } from '@mui/material';
import { SxProps } from '@mui/system';

export type DateTimePickerProps<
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
    background?: string;
    size?: 'small' | 'medium';
    onChange?: (event: any) => void;
    value?: Date;
    sx?: SxProps<Theme> | undefined;
};
