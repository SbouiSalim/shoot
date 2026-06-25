import { useEffect } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { useLocation, useNavigate } from 'react-router-dom';

import { Visibility, VisibilityOff } from '@mui/icons-material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Box, IconButton, InputAdornment, Typography } from '@mui/material';

import { Main } from './styles';

import { formProps } from './types';

import { Button, Column, Form, Input, Row } from '@/components';
import { Svgs } from '@/constants';
import { useResetPasswordMutation } from '@/graphql/types';
import { getErrorMessage, omitKeys } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';

const ResetPassword = () => {
    // Destruct
    const { state } = useLocation();
    const { handleNextStep } = useAuth();
    const { dir, theme } = useTheme();
    const navigate = useNavigate();
    const { t } = useTranslation('Auth');

    // useState
    // UseForm
    const methods = useForm<formProps>({
        defaultValues: {
            password: '',
            confirm_password: '',
            showPassword: false,
        },
    });

    const dataWatch = useWatch({ control: methods.control });

    // Query And Mutations
    const [resetPassword, { loading }] = useResetPasswordMutation();

    // Functions
    const onClickShowPassword = () => {
        methods.setValue('showPassword', !dataWatch.showPassword);
    };
    const onSubmit = async (input: formProps) => {
        await resetPassword({
            variables: {
                input: omitKeys(input, ['showPassword']),
            },
            onCompleted: async (data) => {
                handleNextStep(data.resetPassword);
            },
            onError: (error) => getErrorMessage(error),
        });
    };

    // UseEffect
    useEffect(() => {
        if (!state?.step) {
            navigate('/auth', { replace: true });
        }
    }, [navigate, state?.step]);

    // Render
    return (
        <Box flexDirection="column" margin="auto">
            <Button
                onClick={() => {
                    navigate(-1);
                }}
                width="auto"
                height={40}
                variant="outlined"
                startIcon={
                    <ArrowBackRoundedIcon
                        sx={dir === 'rtl' ? { transform: 'scale(-1)' } : {}}
                    />
                }
            >
                {t('Cancel')}
            </Button>
            <Main className="fadeIn">
                <Form
                    onSubmit={onSubmit}
                    methods={methods}
                    Column
                    gap={2}
                    alignItems="center"
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '60px',
                            height: '60px',
                            borderRadius: '30px',
                            backgroundColor:
                                theme.palette.mode === 'dark'
                                    ? '#353535'
                                    : '#E2E2E2',

                            margin: '0 auto',
                        }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '20px',
                                backgroundColor:
                                    theme.palette.mode === 'dark'
                                        ? '#3d3c3c'
                                        : '#D0D0D0',
                            }}
                        >
                            <Svgs.Key />
                        </Box>
                    </Box>
                    <Typography color={'#fff'} variant="h4">
                        {t('PasswordTitle')}
                    </Typography>
                    <Typography
                        color={'#fff'}
                        textAlign="center"
                        variant="body2"
                    >
                        {t('PasswordMessage')}
                    </Typography>
                    <Column>
                        <Typography color={'#fff'}>{t('Password')}</Typography>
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
                            sx={{
                                minWidth: 350,
                                '& input::placeholder': {
                                    color: '#f5f5f5',
                                },
                            }}
                        />
                    </Column>

                    <Column>
                        <Typography color={'#fff'}>
                            {t('ConfirmPassword')}
                        </Typography>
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
                            sx={{
                                minWidth: 350,
                                '& input::placeholder': {
                                    color: '#f5f5f5',
                                },
                            }}
                        />
                    </Column>
                    {/* <Input
                        minWidth={300}
                        type={dataWatch.showPassword ? 'text' : 'password'}
                        name="password"
                        label={t('Password')}
                        required
                        variant="filled"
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
                    <Input
                        type={dataWatch.showPassword ? 'text' : 'password'}
                        name="confirm_password"
                        label={t('ConfirmPassword')}
                        variant="filled"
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
                    /> */}
                    <Row
                        gap={2}
                        sx={(theme) => ({
                            [theme.breakpoints.down('sm')]: {
                                marginTop: theme.spacing(15),
                            },
                        })}
                    >
                        <Button
                            variant="contained"
                            size="large"
                            type="submit"
                            loading={loading}
                            fullWidth
                            sx={{ minWidth: '350px' }}
                        >
                            {t('Submit')}
                        </Button>
                    </Row>
                </Form>
            </Main>
        </Box>
    );
};

export default ResetPassword;
