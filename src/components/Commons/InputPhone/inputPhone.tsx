import { FC } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import { useTranslation } from '@/hooks';

import { TextFieldInput } from './inputPhone.styles';
import { InputProps } from './inputPhone.types';

import { matchIsValidTel } from 'mui-tel-input';

const InputPhone: FC<InputProps> = (props) => {
    const {
        name,
        label,
        margin,
        minWidth,
        fullWidth,
        width,
        disabled,
        placeholder,
        rows,
        endAdornment,
        rules,
        helperText,
        isError,
        background,
        onlyCountries,
        required,
        noHelperTextSpace,
        size,
        variant = 'filled',
    } = props;
    const { control } = useFormContext();
    const { t } = useTranslation('Validation');
    //render
    return (
        <Controller
            name={name}
            control={control}
            rules={{
                ...(required && { required: t('Required') }),
                ...rules,
                validate: (value: string) =>
                    (!required && !value) ||
                    matchIsValidTel(value) ||
                    t(t('InvalidPhone')),
            }}
            render={({
                field: { onChange, value, ...rest },
                fieldState: { error },
            }) => (
                <TextFieldInput
                    dir="ltr"
                    {...rest}
                    forceCallingCode
                    langOfCountryName="TN"
                    background={background}
                    id={label}
                    fullWidth={
                        typeof fullWidth === 'boolean' ? fullWidth : true
                    }
                    disabled={disabled}
                    label={label}
                    variant={variant}
                    style={{ margin, minWidth, width }}
                    placeholder={placeholder}
                    rows={rows}
                    value={value}
                    helperText={
                        helperText || error?.message || noHelperTextSpace
                            ? ''
                            : ' '
                    }
                    size={size}
                    error={isError || error?.message !== undefined}
                    InputProps={{
                        endAdornment,
                    }}
                    onlyCountries={onlyCountries}
                    defaultCountry={'TN'}
                    onChange={onChange}
                />
            )}
        />
    );
};
export { InputPhone };
