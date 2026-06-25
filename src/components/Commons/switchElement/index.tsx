import { FC } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import { FormControlLabel, Switch } from '@mui/material';

import { SwitchElementProps } from './types';

export const SwitchElement: FC<SwitchElementProps> = (props) => {
    const { control } = useFormContext();
    const { name, rules, label, sx, disabled } = props;

    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({ field: { onChange, value } }) => (
                <FormControlLabel
                    control={
                        <Switch
                            disabled={disabled}
                            checked={value}
                            onChange={onChange}
                            sx={sx}
                        />
                    }
                    label={label}
                />
            )}
        />
    );
};
