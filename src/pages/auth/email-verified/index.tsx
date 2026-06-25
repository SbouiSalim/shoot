import { useLocation } from 'react-router-dom';

import { Box, Typography } from '@mui/material';

import { Main } from './styles';

import { Button, Row } from '@/components';
import { Svgs } from '@/constants';
import { useAuth, useTheme, useTranslation } from '@/hooks';

const EmailVerified = () => {
    const location = useLocation();
    const validateOtp = location?.state;
    const { t } = useTranslation('Auth');
    const { theme } = useTheme();
    const { handleNextStep } = useAuth();

    return (
        <Main className="fadeIn">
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
                        <Svgs.ConfirmIcon />
                    </Box>
                </Box>
                <Typography color={'#fff'} variant="h4">
                    {t('EmailVerifiedTitle')}
                </Typography>
                <Typography
                    sx={{ textAlign: 'center' }}
                    variant="body2"
                    color="GrayText"
                >
                    {t('EmailVerifiedMessage')}
                </Typography>
            </Box>
            <Row
                gap={2}
                sx={(theme) => ({
                    [theme.breakpoints.down('sm')]: {
                        marginTop: theme.spacing(33),
                    },
                })}
            >
                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{
                        color: '#1E1E1E',
                    }}
                    minWidth={350}
                    onClick={() => {
                        validateOtp && handleNextStep(validateOtp);
                    }}
                >
                    {t('Submit')}
                </Button>
            </Row>
        </Main>
    );
};
export default EmailVerified;
