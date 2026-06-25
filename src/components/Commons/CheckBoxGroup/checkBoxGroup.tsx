import { Controller, useFormContext } from 'react-hook-form';

import { useTheme } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import Group from '@mui/material/RadioGroup';

import { CheckboxGroupProps } from './checkBoxGroup.types';

function CheckboxGroup<T>(props: CheckboxGroupProps<T>): JSX.Element {
    const theme = useTheme();
    const {
        name,
        label,
        data,
        margin,
        fullWidth,
        rules,
        getOptionValue,
        getOptionLabel,
    } = props;
    const { control, setValue } = useFormContext();
    const onChange =
        (values: Array<T>) => (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = (event.target as HTMLInputElement).value;
            const target = values?.find(
                (o) => getOptionValue(o).toString() === value,
            );
            let newValues: Array<T> = Object.assign([], values);
            if (target) {
                newValues = newValues.filter(
                    (o) => getOptionValue(o).toString() !== value,
                );
            } else {
                const itemToPush = data.find(
                    (o) => getOptionValue(o).toString() === value,
                );
                if (itemToPush) {
                    newValues.push(itemToPush);
                }
            }
            setValue(name, newValues);
        };
    //render
    const renderItem = (values: Array<T>) => {
        return data.map((item, index) => {
            const found =
                values &&
                values.find(
                    (o) =>
                        getOptionValue(o).toString() ===
                        getOptionValue(item).toString(),
                );
            const color = found
                ? theme.palette.primary.dark
                : theme.palette.text.primary;
            return (
                <FormControlLabel
                    key={index}
                    label={getOptionLabel(item)}
                    value={getOptionValue(item)}
                    control={
                        <Checkbox
                            checked={!!found}
                            onChange={onChange(values)}
                        />
                    }
                    sx={{ textTransform: 'capitalize', color }}
                />
            );
        });
    };
    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({ field: { value }, fieldState: { error } }) => (
                <FormControl
                    style={{ margin }}
                    fullWidth={
                        typeof fullWidth === 'boolean' ? fullWidth : true
                    }
                >
                    <FormLabel id={label}>{label}</FormLabel>
                    <Group
                        aria-labelledby="row-radio-buttons-group-label"
                        name="row-radio-buttons-group"
                    >
                        {renderItem(value)}
                    </Group>
                    <FormHelperText error={error?.message !== null}>
                        {error?.message}
                    </FormHelperText>
                </FormControl>
            )}
        />
    );
}
export { CheckboxGroup };
