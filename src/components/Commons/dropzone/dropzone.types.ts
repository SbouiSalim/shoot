/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from 'react';

import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

import { BoxProps, SxProps, Theme } from '@mui/material';

import { Accept } from 'react-dropzone';

export type FileProps = File & {
    preview: string;
    id: string;
};

export type DropzoneProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = BoxProps & {
    name: TName;
    ref?: any;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    accept?: Accept;
    multiple?: boolean;
    noImage?: boolean;
    maxFiles?: number;
    helperText?: string | null;
    progress?: number | null;
    height?: number;
    width?: number | string;
    borderRadius?: string | number;
    text?: string | null;
    caption?: string | null;
    iconSize?: number;
    sx?: SxProps<Theme>;
    iconFill?: string;
    textFontSize?: number;
    getOptionValue?: (file: FileProps) => void;
    removeHandler?: (event: React.SyntheticEvent) => void;
};

export type FilesProps = File & {
    name: string;
    preview: string;
    id: string;
    path?: string;
};
export type FilesDropzoneProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    ref?: any;
    name: string;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    required?: boolean;
    progress?: number | null;
    multiFilesView?: boolean;
    height?: number | string;
    multiple?: boolean;
    stretch?: boolean;
    width?: number | string;
    disabled?: boolean;
    accept?: Accept;
    sx?: SxProps<Theme> | undefined;
    value?: FileProps[];
    text?: string | null | ReactNode;
    caption?: string | null;
    gridTemplateMultipleFiles?: string;
    coverPhotoId?: string | number | null;
    handleCoverPhotoSelect?: (id: string) => void;
    maxFiles?: number;
};
