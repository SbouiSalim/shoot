import { useForm, useWatch } from 'react-hook-form';

import { useLocation, useNavigate } from 'react-router-dom';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Box, Typography } from '@mui/material';

import { Main } from './styles';

import { formProps } from './types';

import { Button, Column, Form, Input, RadioGroup, Row } from '@/components';
import { Svgs } from '@/constants';
import {
    useForgotPasswordByEmailMutation,
    useForgotPasswordByUserNameMutation,
} from '@/graphql/types';
import { getErrorMessage, omitKeys } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';

const ForgotPassword = () => {
    // Destruct
    const { handleNextStep } = useAuth();
    const { state } = useLocation();

    const { dir, theme } = useTheme();
    const navigate = useNavigate();
    const { t } = useTranslation('Auth');
    // UseForm
    const methods = useForm<formProps>({
        defaultValues: {
            email: state?.email || '',
            user_name: state?.user_name || '',
            type: state?.email ? 'Email' : 'UserName',
        },
    });
    const type = useWatch(methods).type;
    // Query And Mutations
    const [nameReset, { loading: emailLoading }] =
        useForgotPasswordByUserNameMutation();
    const [emailReset, { loading: nameLoading }] =
        useForgotPasswordByEmailMutation();

    // Functions
    const onSubmit = async (input: formProps) => {
        type === 'Email'
            ? await emailReset({
                  variables: {
                      input: omitKeys(input, ['type', 'user_name']),
                  },
                  onCompleted: async (data) => {
                      handleNextStep(
                          data.forgotPasswordByEmail,
                          input.email
                              ? { email: input.email }
                              : { userName: input.user_name },
                      );
                  },
                  onError: (error) => getErrorMessage(error),
              })
            : await nameReset({
                  variables: {
                      input: omitKeys(input, ['type', 'email']),
                  },
                  onCompleted: async (data) => {
                      handleNextStep(data.forgotPasswordByUserName);
                  },
                  onError: (error) => getErrorMessage(error),
              });
    };

    // Render
    return (
        <Box flexDirection="column" margin="auto">
            <Button
                variant="pill"
                onClick={() => {
                    navigate(-1);
                }}
                width="auto"
                height={40}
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
                            alignItems: 'center',
                            justifyContent: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            rowGap: '16px',
                        }}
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
                            {t('ForgotPasswordTitle')}
                        </Typography>
                        <Typography color={'#fff'} variant="body2">
                            {t('ForgotPasswordMessage')}
                        </Typography>
                        <RadioGroup
                            name="type"
                            row
                            data={['Email', 'UserName']}
                            getOptionLabel={(item) => t(item)}
                            getOptionValue={(item) => item}
                            sx={{
                                color: '#fff',
                                '& .MuiRadio-root': {
                                    color: '#ffffff80',
                                },
                                '& .MuiRadio-root.Mui-checked': {
                                    color: '#AFEA01',
                                },
                            }}
                        />
                        {type === 'Email' && (
                            <Column>
                                <Typography color="#fff">
                                    {t('Email')}
                                </Typography>
                                <Input
                                    type="email"
                                    name="email"
                                    size="small"
                                    placeholder={t('EmailPlaceholder')}
                                    required
                                    sx={{
                                        minWidth: 350,
                                        '& input::placeholder': {
                                            color: '#f5f5f5',
                                        },
                                    }}
                                />
                            </Column>
                        )}
                        {type === 'UserName' && (
                            <Column>
                                <Typography color="#fff">
                                    {t('UserName')}
                                </Typography>
                                <Input
                                    type="email"
                                    name="user_name"
                                    size="small"
                                    placeholder={t('UserNamePlaceholder')}
                                    required
                                    sx={{
                                        minWidth: 350,
                                        '& input::placeholder': {
                                            color: '#f5f5f5',
                                        },
                                    }}
                                />
                            </Column>
                        )}
                    </Box>
                    <Row
                        sx={(theme) => ({
                            [theme.breakpoints.down('sm')]: {
                                marginTop: theme.spacing(20),
                            },
                        })}
                    >
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            loading={nameLoading || emailLoading}
                            sx={{
                                color: '#1E1E1E',
                            }}
                            minWidth={350}
                        >
                            {t('Submit')}
                        </Button>
                    </Row>
                </Form>
            </Main>
        </Box>
    );
};

export default ForgotPassword;
