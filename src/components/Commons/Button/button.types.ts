import React from 'react';

import { LoadingButtonProps } from '@mui/lab/LoadingButton';
import { SxProps, Theme } from '@mui/material';

export type ButtonProps = LoadingButtonProps & {
    children?: React.ReactNode;
    width?: number | string;
    minWidth?: number | string;
    margin?: number | string;
    borderRadius?: number | string;
    padding?: number | string;
    alignSelf?: string;
    textDecorationLine?: string;
    height?: number;
    fontSize?: number;
    fontWeight?: number;
    backgroundColor?: string;
    sx?: SxProps<Theme>;
};
