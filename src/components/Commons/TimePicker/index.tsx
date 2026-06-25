import { FC } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import {
    TimePicker as MuiTimePicker,
    renderTimeViewClock,
} from '@mui/x-date-pickers';

import { TimePickerProps } from './types';

const TimePicker: FC<TimePickerProps> = (props) => {
    const {
        name,
        label,
        fullWidth,
        rules,
        variant,
        minutesStep,
        size,
        defaultValue = new Date(),
        minTime,
        maxTime,
        value: PropsValue,
        onChange: PropsOnChange,
        ...restProps
    } = props;
    const { control } = useFormContext();

    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
                <MuiTimePicker
                    label={label}
                    value={PropsValue || value || defaultValue}
                    onChange={(newValue) => {
                        if (PropsOnChange) PropsOnChange(newValue);
                        onChange(newValue);
                    }}
                    minutesStep={minutesStep}
                    minTime={minTime}
                    maxTime={maxTime}
                    defaultValue={defaultValue}
                    ampm={false}
                    viewRenderers={{
                        hours: renderTimeViewClock,
                        minutes: renderTimeViewClock,
                    }}
                    timezone="system"
                    slotProps={{
                        popper: {
                            placement: 'bottom-end',
                        },
                        textField: {
                            variant: variant || 'filled',
                            size,
                            fullWidth:
                                typeof fullWidth === 'boolean'
                                    ? fullWidth
                                    : true,
                            helperText: error?.message,
                            error: error?.message !== undefined,
                        },
                    }}
                    {...restProps}
                />
            )}
        />
    );
};

export { TimePicker };
