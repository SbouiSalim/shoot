import { FC } from 'react';

import LoadingButton from '@mui/lab/LoadingButton';

import { ButtonProps } from './button.types';

import { Row } from '../Flex';

const Button: FC<ButtonProps> = (props) => {
    const {
        children,
        margin,
        width,
        minWidth,
        fullWidth,
        alignSelf,
        textDecorationLine,
        height,
        borderRadius,
        backgroundColor,
        sx,
        startIcon,
        endIcon,
        variant = 'contained',
        ...rest
    } = props;
    //render
    return (
        <LoadingButton
            {...rest}
            sx={{
                margin,
                width,
                height,
                minWidth,
                alignSelf,
                textDecorationLine,
                borderRadius,
                backgroundColor,
                ...(fullWidth ? { flex: 1 } : {}),
                ...sx,
            }}
            disableElevation
            variant={variant}
            disabled={props.loading || props.disabled}
        >
            <Row alignItems="center" justifyContent="space-between" gap={2}>
                {startIcon}
                {children} {endIcon}
            </Row>
        </LoadingButton>
    );
};

export { Button };
