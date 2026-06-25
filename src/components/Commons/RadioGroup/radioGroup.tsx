import { Controller, useFormContext } from 'react-hook-form';

import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import Group from '@mui/material/RadioGroup';

import { useTranslation } from '@/hooks';

import { RadioGroupProps } from './radioGroup.types';

function RadioGroup<T>(props: RadioGroupProps<T>): JSX.Element {
    const {
        name,
        label,
        data,
        margin,
        color,
        fullWidth,
        disabled,
        required,
        rules,
        getOptionValue,
        getOptionLabel,
        row,
        ...rest
    } = props;
    const { control } = useFormContext();
    const { t } = useTranslation('Validation');
    //render
    const renderItem = () => {
        return data.map((item, index) => {
            return (
                <FormControlLabel
                    key={index}
                    value={getOptionValue(item)}
                    control={<Radio color={color} />}
                    sx={{ m: 0, textTransform: 'capitalize' }}
                    label={getOptionLabel(item)}
                />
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
            render={({ field: { onChange, value }, fieldState: { error } }) => (
                <FormControl
                    style={{ margin }}
                    fullWidth={
                        typeof fullWidth === 'boolean' ? fullWidth : true
                    }
                    disabled={disabled}
                >
                    <FormLabel
                        id={label}
                        sx={{
                            color: error?.message
                                ? 'error.main'
                                : 'text.primary',
                        }}
                    >
                        {label}
                    </FormLabel>
                    <Group
                        row={row}
                        aria-labelledby="row-radio-buttons-group-label"
                        name="row-radio-buttons-group"
                        value={value}
                        onChange={onChange}
                        {...rest}
                    >
                        {renderItem()}
                    </Group>
                    <FormHelperText error={error?.message !== null}>
                        {error?.message}
                    </FormHelperText>
                </FormControl>
            )}
        />
    );
}
export { RadioGroup };
