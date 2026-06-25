import { FC } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import {
    MobileDateTimePicker as MuiDateTimePicker,
    renderTimeViewClock,
} from '@mui/x-date-pickers';

import { DateTimePickerProps } from './types';

const DateTimePicker: FC<DateTimePickerProps> = (props) => {
    const {
        name,
        label,
        fullWidth,
        rules,
        variant,
        minDateTime,
        minDate,
        maxDateTime,
        maxDate,
        minutesStep,
        size,
        value,
        onChange,
        sx,
        ...restProps
    } = props;
    const { control } = useFormContext();
    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({
                field: { onChange: onFormChange, value: formValue },
                fieldState: { error },
            }) => (
                <MuiDateTimePicker
                    label={label}
                    value={value ? value : formValue}
                    minDateTime={minDateTime}
                    minDate={minDate}
                    maxDateTime={maxDateTime}
                    maxDate={maxDate}
                    ampm={false}
                    minutesStep={minutesStep}
                    viewRenderers={{
                        hours: renderTimeViewClock,
                        minutes: renderTimeViewClock,
                    }}
                    timezone="system"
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
                    {...restProps}
                    onChange={(e) => {
                        onFormChange(e);
                        onChange?.(e);
                    }}
                    sx={{
                        '& .MuiInputBase-input': {
                            borderRadius: '8px',
                            // border: '1px solid #343434',
                        },
                        '& .MuiFilledInput-root': {
                            background: 'rgba(255, 255, 255, 0.09)',
                            borderRadius: '8px',
                            border: '1px solid #343434',
                        },
                        ...sx,
                    }}
                />
            )}
        />
    );
};

export { DateTimePicker };
