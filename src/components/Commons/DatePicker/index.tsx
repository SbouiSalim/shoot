import { FC } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';

import { DatePickerProps } from './types';

import { useTranslation } from '@/hooks';

const DatePicker: FC<DatePickerProps> = (props) => {
    const {
        name,
        label,
        fullWidth,
        rules,
        variant,
        minDate,
        maxDate,
        size,
        required,
        value: PropsValue,
        onChange: PropsOnChange,
        views,
        ...restProps
    } = props;
    const { control } = useFormContext();
    const { t } = useTranslation('Validation');
    return (
        <Controller
            control={control}
            name={name}
            rules={{
                ...(required && { required: t('Required') }),
                ...rules,
            }}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
                <MuiDatePicker
                    label={label}
                    value={PropsValue || value}
                    onChange={PropsOnChange || onChange}
                    minDate={minDate}
                    maxDate={maxDate}
                    slotProps={{
                        textField: {
                            inputProps: {
                                style: { cursor: 'pointer' },
                            },
                            size,
                            variant: variant || 'filled',
                            fullWidth:
                                typeof fullWidth === 'boolean'
                                    ? fullWidth
                                    : true,
                            helperText: error?.message,
                            error: error?.message !== undefined,
                        },
                    }}
                    views={views}
                    {...restProps}
                />
            )}
        />
    );
};

export { DatePicker };
