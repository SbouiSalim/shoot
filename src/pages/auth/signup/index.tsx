/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm, useWatch } from 'react-hook-form';

import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment, Typography } from '@mui/material';

import { Main } from './styles';

import { formProps } from './types';

import { Button, Column, Form, Input, Link, Row } from '@/components';
import { useSignInGoogleMutation, useSignUpMutation } from '@/graphql/types';
import { getErrorMessage, omitKeys } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';
import { GoogleLogin } from '@react-oauth/google';

const SignUp = () => {
    const { handleNextStep } = useAuth();
    const { dir, theme } = useTheme();
    const { t } = useTranslation('Auth');
    const methods = useForm<formProps>({
        defaultValues: {
            email: '',
            user_name: '',
            first_name: '',
            last_name: '',
            password: '',
            confirm_password: '',
            showPassword: false,
        },
    });
    const dataWatch = useWatch({ control: methods.control });

    const [register, { loading }] = useSignUpMutation();
    const [SignInGoogleMutate] = useSignInGoogleMutation();

    const onClickShowPassword = () => {
        methods.setValue('showPassword', !dataWatch.showPassword);
    };

    const onSubmit = async (input: formProps) => {
        await register({
            variables: { input: omitKeys(input, ['showPassword']) },
            onCompleted: (data) => {
                handleNextStep(data?.playerSignUp);
            },
            onError: (error) => getErrorMessage(error),
        });
    };
    const handleSuccess = async (response: any) => {
        const idToken = response.credential;
        await SignInGoogleMutate({
            variables: {
                signInGoogleInput: {
                    credential: idToken,
                },
            },
            onCompleted: (data) => {
                handleNextStep(data?.signInGoogle);
            },
            onError: (error) => getErrorMessage(error),
        });
    };
    return (
        <Main>
            <Form methods={methods} onSubmit={onSubmit} Column gap={2}>
                <Typography variant="h3">{t('SignUp')}</Typography>
                <Typography variant="body2" color="GrayText">
                    {t('WelcomeLogin')}
                </Typography>

                <Column>
                    <Typography>{t('UserName')}</Typography>
                    <Input
                        type="text"
                        name="user_name"
                        size="small"
                        placeholder={t('UserName')}
                        required
                    />
                </Column>

                <Column>
                    <Typography>{t('Email')}</Typography>
                    <Input
                        name="email"
                        type="email"
                        placeholder={t('Email')}
                        required
                        size="small"
                    />
                </Column>

                <Row
                    gap={2}
                    sx={(theme) => ({
                        [theme.breakpoints.down('sm')]: {
                            flexWrap: 'wrap',
                        },
                    })}
                >
                    <Column
                        sx={(theme) => ({
                            [theme.breakpoints.down('sm')]: {
                                width: '100%',
                            },
                        })}
                    >
                        <Typography>{t('FirstName')}</Typography>
                        <Input
                            name="first_name"
                            placeholder={t('FirstName')}
                            required
                            size="small"
                            min={3}
                        />
                    </Column>

                    <Column
                        sx={(theme) => ({
                            [theme.breakpoints.down('sm')]: {
                                width: '100%',
                            },
                        })}
                    >
                        <Typography>{t('LastName')}</Typography>
                        <Input
                            name="last_name"
                            placeholder={t('LastName')}
                            required
                            size="small"
                            min={3}
                        />
                    </Column>
                </Row>

                <Column>
                    <Typography>{t('Password')}</Typography>
                    <Input
                        type={dataWatch.showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder={t('Password')}
                        required
                        endAdornment={
                            <InputAdornment
                                position={dir === 'rtl' ? 'start' : 'end'}
                            >
                                <IconButton
                                    aria-label="toggle password visibility"
                                    onClick={onClickShowPassword}
                                    edge="end"
                                >
                                    {dataWatch.showPassword ? (
                                        <VisibilityOff />
                                    ) : (
                                        <Visibility />
                                    )}
                                </IconButton>
                            </InputAdornment>
                        }
                        size="small"
                    />
                </Column>

                <Column>
                    <Typography>{t('ConfirmPassword')}</Typography>
                    <Input
                        type={dataWatch.showPassword ? 'text' : 'password'}
                        name="confirm_password"
                        placeholder={t('ConfirmPassword')}
                        required
                        endAdornment={
                            <InputAdornment
                                position={dir === 'rtl' ? 'start' : 'end'}
                            >
                                <IconButton
                                    aria-label="toggle password visibility"
                                    onClick={onClickShowPassword}
                                    edge="end"
                                >
                                    {dataWatch.showPassword ? (
                                        <VisibilityOff />
                                    ) : (
                                        <Visibility />
                                    )}
                                </IconButton>
                            </InputAdornment>
                        }
                        size="small"
                        minWidth={350}
                    />
                </Column>

                <Row>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        loading={loading}
                        style={{
                            color: '#000000',
                        }}
                    >
                        {t('Create')}
                    </Button>
                </Row>

                <Row>
                    <GoogleLogin
                        onSuccess={handleSuccess}
                        onError={() => {
                            console.error('Login Failed');
                        }}
                        theme={
                            theme.palette.mode === 'dark'
                                ? 'filled_black'
                                : 'outline'
                        }
                        containerProps={{
                            style: {
                                width: '100%',
                            },
                        }}
                    />
                </Row>

                <Row alignItems="center" gap={1} justifyContent="center">
                    <Typography>{t('SignInMessage')}</Typography>
                    <Link href="/auth">{t('SignIn')}</Link>
                </Row>
            </Form>
        </Main>
    );
};

export default SignUp;
