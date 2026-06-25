import { FC } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import { useTranslation } from '@/hooks';

import { TextFieldInput } from './input.styles';
import { InputProps } from './input.types';

const Input: FC<InputProps> = (props) => {
    const {
        name,
        label,
        margin,
        ltr,
        background,
        minWidth,
        maxWidth,
        fullWidth,
        maxLength,
        width,
        height,
        multiline,
        placeholder,
        rows,
        type,
        endAdornment,
        startAdornment,
        borderRadius,
        rules,
        helperText,
        isError,
        disabled,
        min,
        max,
        variant,
        sx,
        dir,
        required,
        noHelperTextSpace,
        autoFocus,
        minLength,
        ...Props
    } = props;
    const { control } = useFormContext();
    const { t } = useTranslation('Validation');

    //render
    return (
        <Controller
            control={control}
            name={name}
            rules={{
                ...(required && { required: t('Required') }),
                ...(typeof min === 'number' && {
                    min: { value: min, message: `min ${min}` },
                }),
                ...(typeof max === 'number' && {
                    max: { value: max, message: `max ${max}` },
                }),
                ...(typeof minLength === 'number' && {
                    minLength: {
                        value: minLength,
                        message: t(`Minimum length is ${minLength}`),
                    },
                }),
                ...rules,
            }}
            render={({
                field: { onChange, value, ...rest },
                fieldState: { error },
            }) => (
                <TextFieldInput
                    {...rest}
                    id={label}
                    fullWidth={
                        typeof fullWidth === 'boolean' ? fullWidth : true
                    }
                    label={label}
                    sx={sx}
                    dir={dir}
                    autoFocus={autoFocus}
                    disabled={disabled}
                    variant={variant || 'outlined'}
                    style={{ margin, minWidth, maxWidth, width, height }}
                    multiline={multiline}
                    placeholder={placeholder}
                    rows={rows}
                    value={value}
                    type={type === 'number' ? 'text' : type}
                    helperText={
                        noHelperTextSpace ? '' : helperText || error?.message
                    }
                    error={isError || error?.message !== undefined}
                    {...Props}
                    inputProps={{
                        maxLength,
                        minLength,
                        min,
                        max,
                        direction: ltr || type === 'email' ? 'ltr' : 'auto',
                        style:
                            ltr || type === 'email' ? { direction: 'ltr' } : {},
                    }}
                    background={background}
                    InputProps={{
                        startAdornment,
                        endAdornment,
                        style: {
                            borderRadius: borderRadius,
                        },
                    }}
                    onChange={onChange}
                />
            )}
        />
    );
};
export { Input };
