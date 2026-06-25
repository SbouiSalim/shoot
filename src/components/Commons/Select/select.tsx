/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import CircleIcon from '@mui/icons-material/Circle';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import SelectList from '@mui/material/Select';

import { useTranslation } from '@/hooks';

import { SelectProps } from './select.types';

function Select<T>(props: SelectProps<T>): JSX.Element {
    const {
        variant,
        name,
        label,
        data,
        margin,
        width,
        minWidth,
        fullWidth,
        rules,
        helperText,
        size,
        value,
        onChange,
        disabled,
        required,
        getOptionValue,
        getOptionLabel,
        onSelectionchange,
        sx,
        defaultValue,
        startAdornment,
        circleIcon,
    } = props;
    const { t } = useTranslation('Validation');
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };
    useEffect(() => {
        window.addEventListener('scroll', handleClose);
        return () => window.removeEventListener('scroll', handleClose);
    }, []);

    const { control } = useFormContext();
    //render
    const renderItem = () => {
        return data.map((item, index) => {
            return (
                <MenuItem
                    key={index}
                    sx={{ borderRadius: '5px', my: 0.5 }}
                    value={getOptionValue(item)}
                >
                    {circleIcon && (
                        <CircleIcon
                            sx={{
                                color: (item as any)?.color,
                                marginRight: '8px',
                                width: '10px',
                                height: '10px',
                            }}
                        />
                    )}
                    {getOptionLabel(item)}
                </MenuItem>
            );
        });
    };
    return (
        <Controller
            control={control}
            name={name}
            rules={{
                ...(required && { required: t('Required') }),
                ...rules,
            }}
            render={({
                field: { onChange: onChangeForm, value: FormValue },
                fieldState: { error },
            }) => {
                const isError = error && error.message !== null;
                return (
                    <FormControl
                        variant={variant || 'outlined'}
                        size={size}
                        style={{ margin, width, minWidth }}
                        sx={sx}
                        error={isError}
                        fullWidth={
                            typeof fullWidth === 'boolean' ? fullWidth : true
                        }
                    >
                        <InputLabel id={label}>{label}</InputLabel>
                        <SelectList
                            MenuProps={{
                                disableScrollLock: true,
                                PaperProps: {
                                    sx: {
                                        padding: '0px',
                                        my: '2px',
                                        borderRadius: '5px',
                                    },
                                },
                                MenuListProps: {
                                    sx: {
                                        borderRadius: 5,
                                        padding: 0,
                                    },
                                },
                            }}
                            labelId={`select-${label}`}
                            id={label}
                            open={open}
                            onClose={handleClose}
                            onOpen={handleOpen}
                            value={value || FormValue || ''}
                            error={isError}
                            label={label}
                            disabled={disabled}
                            onChange={(e) => {
                                (onChange || onChangeForm)(e as any);
                                onSelectionchange?.(e?.target?.value);
                            }}
                            defaultValue={defaultValue}
                            startAdornment={startAdornment}
                            sx={sx}
                        >
                            {renderItem()}
                        </SelectList>
                        <FormHelperText error={props.isError || isError}>
                            {helperText || error?.message}
                        </FormHelperText>
                    </FormControl>
                );
            }}
        />
    );
}
export { Select };
