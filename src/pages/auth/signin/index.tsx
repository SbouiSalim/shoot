/* eslint-disable @typescript-eslint/no-explicit-any */
import { SubmitHandler, useForm, useWatch } from 'react-hook-form';

import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment, Typography } from '@mui/material';

import { Main } from './styles';

import { formProps } from './types';

import { Button, Column, Form, Input, Link, Row } from '@/components';
import {
    useSignInEmailMutation,
    useSignInGoogleMutation,
} from '@/graphql/types';
import { getErrorMessage, omitKeys } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';
import { GoogleLogin } from '@react-oauth/google';

const SignIn = () => {
    // Destruct
    const { handleNextStep } = useAuth();
    const { dir, theme } = useTheme();
    const { t } = useTranslation('Auth');
    // UseForm
    const methods = useForm<formProps>({
        defaultValues: {
            email: '',
            password: '',
            showPassword: false,
        },
    });
    const dataWatch = useWatch({ control: methods.control });

    // Query And Mutations
    const [SignInMutate, { loading }] = useSignInEmailMutation();
    const [SignInGoogleMutate] = useSignInGoogleMutation();

    // Functions
    const onClickShowPassword = () => {
        methods.setValue('showPassword', !dataWatch.showPassword);
    };

    const onSubmit: SubmitHandler<formProps> = async (input) => {
        await SignInMutate({
            variables: {
                input: omitKeys(input, ['showPassword']),
            },
            onCompleted: (data) => {
                handleNextStep(data?.signInEmail);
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

    // const login = useGoogleLogin({
    //     onSuccess: (tokenResponse) => {
    //         console.log(tokenResponse);
    //     },
    //     onError: () => {
    //         console.log('Login Failed');
    //     },
    // });

    return (
        <Main>
            <Form methods={methods} onSubmit={onSubmit} Column gap={2}>
                <Typography variant="h3">{t('Login')}</Typography>
                <Typography variant="body2" color="GrayText">
                    {t('WelcomeLogin')}
                </Typography>
                <Column>
                    <Typography>{t('Email')}</Typography>
                    <Input
                        type="email"
                        name="email"
                        size="small"
                        placeholder={t('EmailPlaceholder')}
                        required
                        minWidth={350}
                    />
                </Column>
                <Column>
                    <Typography>{t('Password')}</Typography>
                    <Input
                        type={dataWatch.showPassword ? 'text' : 'password'}
                        name="password"
                        size="small"
                        placeholder={t('PasswordPlaceholder')}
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
                    />
                </Column>
                <Row gap={1} justifyContent="end">
                    <Link href="/auth/forgot-password">
                        {t('ForgotPasswordTitle')}
                    </Link>
                </Row>
                <Row gap={2}>
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        loading={loading}
                    >
                        {t('SignIn')}
                    </Button>
                </Row>

                <Row width="100%">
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
                    <Typography>{t('SignUpMessage')}</Typography>
                    <Link href="/auth/signup">{t('SignUp')}</Link>
                </Row>
            </Form>
        </Main>
    );
};

export default SignIn;
