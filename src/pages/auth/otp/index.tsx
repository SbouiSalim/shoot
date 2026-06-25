import { useEffect } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { useLocation, useNavigate } from 'react-router-dom';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Box, Typography } from '@mui/material';

import { Main } from './styles';

import { formProps } from './types';

import { Button, Column, Form, Row } from '@/components';
import { useResendOtpMutation, useValidateOtpMutation } from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';

import OTPInput from 'react-otp-input';

const OtpPage = () => {
    // Destruct
    const { state } = useLocation();
    const { handleNextStep } = useAuth();
    const navigate = useNavigate();
    const { theme, dir } = useTheme();
    const { t } = useTranslation('Auth');
    // useState
    const methods = useForm<formProps>({
        defaultValues: {
            otp: '',
        },
    });

    const dataWatch = useWatch({ control: methods.control });

    // Query And Mutations
    const [validateOtp, { loading }] = useValidateOtpMutation();
    const [resend, { loading: loadingResend }] = useResendOtpMutation();

    // Functions
    const onResetMutation = async () => {
        await resend({
            onCompleted: async (data) => {
                handleNextStep(data.reSendOtp);
            },
            onError: (error) => getErrorMessage(error),
        });
    };
    const onSubmit = async (data: formProps) => {
        await validateOtp({
            variables: {
                input: {
                    otp: data?.otp,
                },
            },
            onCompleted: async (data) => {
                // handleNextStep(data.validateOtp);
                navigate('/auth/email-verified', {
                    state: data.validateOtp,
                });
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
                    navigate('/auth/forgot-password', { state: state });
                }}
                width="auto"
                height={40}
                variant="pill"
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
                    {/* <Column
                    sx={{
                        flexGrow: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        rowGap: '16px',
                    }}
                > */}
                    <Typography color={'#fff'} variant="h4">
                        {t('OTP')}
                    </Typography>
                    <Typography
                        color={'#fff'}
                        textAlign="center"
                        variant="body2"
                    >
                        {t('OTPMessage')}
                    </Typography>
                    <Box dir="ltr">
                        <OTPInput
                            value={dataWatch.otp}
                            onChange={(otp) => methods.setValue('otp', otp)}
                            numInputs={4}
                            renderSeparator={<Box minWidth="20px" />}
                            renderInput={(props, index) => (
                                <input
                                    {...props}
                                    required
                                    key={index}
                                    style={{
                                        textAlign: 'center',
                                        fontSize: 40,
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        width: '4rem',
                                        height: '4rem',
                                        cursor: 'pointer',
                                        caretColor: 'transparent',
                                        borderRadius: '10px',
                                        backgroundColor:
                                            theme.palette.background.paper,
                                        color: theme.palette.text.primary,
                                        borderColor: 'transparent',
                                        boxShadow:
                                            theme.palette.mode === 'dark'
                                                ? '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 5px 8px 0px rgba(0,0,0,0.14), 0px 1px 14px 0px rgba(0,0,0,0.12)'
                                                : '0px 2px 4px -1px rgba(0, 0, 0, 0.1), 0px 4px 6px 0px rgba(0, 0, 0, 0.08), 0px 1px 10px 0px rgba(0, 0, 0, 0.06)',
                                    }}
                                />
                            )}
                        />
                    </Box>
                    {/* </Column> */}
                    <Column
                        sx={(theme) => ({
                            [theme.breakpoints.down('sm')]: {
                                marginTop: theme.spacing(30),
                            },
                        })}
                        minWidth={350}
                        flex={1}
                        gap={1}
                    >
                        <Row alignItems="center" justifyContent="center">
                            <Typography color={'#fff'}>
                                {t('ResendOtp')}
                            </Typography>
                            <Button
                                variant="text"
                                onClick={onResetMutation}
                                loading={loadingResend}
                                sx={{
                                    color: theme.palette.primary.main,
                                    textDecoration: 'underline',
                                }}
                            >
                                {t('RequestResend')}
                            </Button>
                        </Row>
                        <Button
                            variant="contained"
                            type="submit"
                            loading={loading}
                            fullWidth
                        >
                            {t('ConfirmAccount')}
                        </Button>
                        {/* <Button
                        variant="outlined"
                        fullWidth
                        sx={{
                            color: '#FFFFFF',
                        }}
                        loading={loadingResend}
                        onClick={onResetMutation}
                    >
                        Resend
                    </Button> */}
                    </Column>
                </Form>
            </Main>
        </Box>
    );
};

export default OtpPage;
