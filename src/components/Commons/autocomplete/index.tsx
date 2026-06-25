import { Controller, useFormContext } from 'react-hook-form';

import { Autocomplete as MuiAutoComplete, TextField } from '@mui/material';

import { AutocompleteProps } from './types';

export function Autocomplete<T>(props: AutocompleteProps<T>): JSX.Element {
    const {
        name,
        inputName,
        options,
        getOptionLabel,
        getOptionValue,
        inputLabel,
        inputPlaceholder,
        inputVariant = 'outlined',
        inputMargin,
        inputFullWidth = true,
        disabled,
        loading,
        multiple,
        freeSolo,
        autoComplete,
        autoHighlight,
        clearOnBlur,
        clearOnEscape,
        disableClearable,
        disableCloseOnSelect,
        disablePortal,
        filterSelectedOptions,
        selectOnFocus,
        sx,
        width = '100%',
        height,
    } = props;
    const { control } = useFormContext();

    return (
        <>
            <Controller
                name={name}
                control={control}
                render={({ field: { value, onChange } }) => (
                    <Controller
                        name={inputName}
                        control={control}
                        render={({
                            field: {
                                value: inputValue,
                                onChange: onInputChange,
                            },
                        }) => (
                            <MuiAutoComplete<T>
                                options={options}
                                getOptionLabel={(option: T | string) => {
                                    if (typeof option === 'string')
                                        return option;
                                    return getOptionLabel(option as T);
                                }}
                                value={
                                    value
                                        ? options.find(
                                              (option) =>
                                                  getOptionValue(option) ===
                                                  value,
                                          )
                                        : null
                                }
                                onChange={(_event, selectedOption) => {
                                    if (multiple) {
                                        const values = Array.isArray(
                                            selectedOption,
                                        )
                                            ? selectedOption.map((option: T) =>
                                                  getOptionValue
                                                      ? getOptionValue(option)
                                                      : option,
                                              )
                                            : [];
                                        onChange(values);
                                    } else {
                                        const value = selectedOption
                                            ? getOptionValue(
                                                  selectedOption as T,
                                              )
                                            : null;
                                        onChange(value);
                                    }
                                }}
                                inputValue={inputValue}
                                onInputChange={(_event, newInputValue) => {
                                    onInputChange(newInputValue);
                                }}
                                disabled={disabled}
                                loading={loading}
                                multiple={multiple}
                                freeSolo={freeSolo}
                                autoComplete={autoComplete}
                                autoHighlight={autoHighlight}
                                clearOnBlur={clearOnBlur}
                                clearOnEscape={clearOnEscape}
                                disableClearable={disableClearable}
                                disableCloseOnSelect={disableCloseOnSelect}
                                disablePortal={disablePortal}
                                filterSelectedOptions={filterSelectedOptions}
                                selectOnFocus={selectOnFocus}
                                sx={{ width, height, ...sx }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant={inputVariant}
                                        label={inputLabel}
                                        placeholder={inputPlaceholder}
                                        margin={inputMargin}
                                        fullWidth={inputFullWidth}
                                    />
                                )}
                            />
                        )}
                    />
                )}
            />
        </>
    );
}
