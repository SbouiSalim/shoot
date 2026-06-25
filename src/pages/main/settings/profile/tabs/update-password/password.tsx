import { useForm, useWatch } from 'react-hook-form';

import { Visibility, VisibilityOff } from '@mui/icons-material';
import {
    Box,
    Divider,
    IconButton,
    InputAdornment,
    Typography,
} from '@mui/material';

import { Button, Column, Form, Input, Row } from '@/components';
import { useUpdatePasswordMutation } from '@/graphql/types';
import { getErrorMessage, omitKeys } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';

import { formProps } from './password.types';

import { toast } from 'sonner';

export const Password = () => {
    const { handleNextStep } = useAuth();
    const { dir } = useTheme();
    const { t } = useTranslation('Settings'); // Adjust the namespace as needed

    const methods = useForm<formProps>({
        defaultValues: {
            old_password: '',
            password: '',
            confirm_password: '',
            showOldPassword: false,
            showNewPassword: false,
            showConfirmPassword: false,
        },
        mode: 'onChange',
        resolver: (values) => {
            const errors: any = {};

            // Strong password validation
            if (values.password) {
                const passwordRegex =
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
                if (!passwordRegex.test(values.password)) {
                    errors.password = {
                        type: 'pattern',
                        message: t('PasswordRequirements'),
                    };
                }
            }

            // Confirm password validation
            if (
                values.confirm_password &&
                values.password !== values.confirm_password
            ) {
                errors.confirm_password = {
                    type: 'validate',
                    message: t('PasswordsDoNotMatch'),
                };
            }

            return {
                values,
                errors,
            };
        },
    });
    const dataWatch = useWatch({ control: methods.control });

    const [update, { loading }] = useUpdatePasswordMutation();
    const onSubmit = async (input: formProps) => {
        await update({
            variables: {
                input: omitKeys(input, [
                    'showConfirmPassword',
                    'showNewPassword',
                    'showOldPassword',
                ]),
            },
            onCompleted: (data) => {
                handleNextStep(data?.updatePassword);
                toast.success(t('PasswordChangedSuccessfully'));
                methods.reset();
            },
            onError: (error) => getErrorMessage(error),
        });
    };
    const onClickShowOldPassword = () => {
        methods.setValue('showOldPassword', !dataWatch.showOldPassword);
    };
    const onClickShowConfirmPassword = () => {
        methods.setValue('showConfirmPassword', !dataWatch.showConfirmPassword);
    };
    const onClickShowNewPassword = () => {
        methods.setValue('showNewPassword', !dataWatch.showNewPassword);
    };
    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <Column>
                <Box p={3}>
                    <Typography variant="subtitle1">{t('Password')}</Typography>
                    <Typography variant="body2" color="GrayText">
                        {t('PleaseEnterCurrentPasswordToChangePassword')}
                    </Typography>
                </Box>
                <Divider />
                <Box display="flex" p={3}>
                    <Typography flex={1} variant="body1">
                        {t('CurrentPassword')}
                    </Typography>
                    <Row flex={3} gap={3}>
                        <Input
                            name="old_password"
                            type={
                                dataWatch.showOldPassword ? 'text' : 'password'
                            }
                            label={t('CurrentPassword')}
                            width="500px"
                            required={true}
                            size="small"
                            endAdornment={
                                <InputAdornment
                                    position={dir === 'rtl' ? 'start' : 'end'}
                                >
                                    <IconButton
                                        aria-label={t(
                                            'ClickToTogglePasswordVisibility',
                                        )}
                                        onClick={onClickShowOldPassword}
                                        edge="end"
                                    >
                                        {dataWatch.showOldPassword ? (
                                            <VisibilityOff />
                                        ) : (
                                            <Visibility />
                                        )}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                    </Row>
                </Box>
                <Divider />

                <Box display="flex" p={3}>
                    <Typography flex="1" variant="body1">
                        {t('NewPassword')}
                    </Typography>
                    <Row flex={3} gap={3}>
                        <Input
                            name="password"
                            type={
                                dataWatch.showNewPassword ? 'text' : 'password'
                            }
                            label={t('NewPassword')}
                            width="500px"
                            required
                            size="small"
                            endAdornment={
                                <InputAdornment
                                    position={dir === 'rtl' ? 'start' : 'end'}
                                >
                                    <IconButton
                                        aria-label={t(
                                            'ClickToTogglePasswordVisibility',
                                        )}
                                        onClick={onClickShowNewPassword}
                                        edge="end"
                                    >
                                        {dataWatch.showNewPassword ? (
                                            <VisibilityOff />
                                        ) : (
                                            <Visibility />
                                        )}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                    </Row>
                </Box>
                <Divider />

                <Box display="flex" p={3}>
                    <Typography flex="1" variant="body1">
                        {t('ConfirmNewPassword')}
                    </Typography>
                    <Row flex={3} gap={3}>
                        <Input
                            name="confirm_password"
                            type={
                                dataWatch.showConfirmPassword
                                    ? 'text'
                                    : 'password'
                            }
                            label={t('ConfirmNewPassword')}
                            width="500px"
                            required={true}
                            size="small"
                            endAdornment={
                                <InputAdornment
                                    position={dir === 'rtl' ? 'start' : 'end'}
                                >
                                    <IconButton
                                        aria-label={t(
                                            'ClickToTogglePasswordVisibility',
                                        )}
                                        onClick={onClickShowConfirmPassword}
                                        edge="end"
                                    >
                                        {dataWatch.showConfirmPassword ? (
                                            <VisibilityOff />
                                        ) : (
                                            <Visibility />
                                        )}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                    </Row>
                </Box>
                <Divider />
                <Box justifyContent="flex-end" display="flex" p={3} gap={2}>
                    <Button variant="outlined" type="reset">
                        {t('Cancel')}
                    </Button>
                    <Button loading={loading} variant="contained" type="submit">
                        {t('UpdatePassword')}
                    </Button>
                </Box>
            </Column>
        </Form>
    );
};
