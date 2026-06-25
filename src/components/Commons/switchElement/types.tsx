import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

import { SwitchProps, SxProps, Theme } from '@mui/material';

export type SwitchElementProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = SwitchProps & {
    name: TName;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    label?: string;
    sx?: SxProps<Theme>;
};
