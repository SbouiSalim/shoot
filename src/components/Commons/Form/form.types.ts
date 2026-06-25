/* eslint-disable */
import {
    FieldPath,
    FieldValues,
    SubmitHandler,
    UseFormReturn,
} from 'react-hook-form';

import { BoxProps, PaperProps } from '@mui/material';

export type FormItemContextValue = {
    id: string;
};
export type FormFieldContextValue<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    name: TName;
};

type BoxPropsOmit = {
    Paper?: false;
} & Omit<BoxProps, 'onSubmit'>;
type PaperPropsOmit = {
    Paper?: true;
} & Omit<PaperProps, 'onSubmit'>;

export type FormProps = {
    Row?: boolean;
    Column?: boolean;
    onSubmit?: SubmitHandler<any>;
    methods: UseFormReturn<any, undefined>;
} & (PaperPropsOmit | BoxPropsOmit);
