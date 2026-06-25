import { FC } from 'react';

import { Controller, useFormContext } from 'react-hook-form';

import { ColorInput, ColorPickerContainer, InputContainer } from './styles';

import { ColorPickerProps } from './types';

const ColorPicker: FC<ColorPickerProps> = (props) => {
    const { name, rules } = props;
    const { control } = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            rules={{
                ...rules,
            }}
            render={({ field, fieldState: { error } }) => (
                <ColorPickerContainer>
                    <InputContainer>
                        <ColorInput
                            sx={{ width: '100%' }}
                            isAlphaHidden
                            format="hex"
                            {...field}
                            helperText={error?.message}
                            error={!!error}
                        />
                    </InputContainer>
                </ColorPickerContainer>
            )}
        />
    );
};

export { ColorPicker };
