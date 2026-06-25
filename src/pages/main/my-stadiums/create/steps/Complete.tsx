import { useNavigate } from 'react-router-dom';

import { Typography } from '@mui/material';

import { Button, Column, Row } from '@/components';
import { useTranslation } from '@/hooks';

const Complete = () => {
    const { t } = useTranslation('CreateStadium');
    const navigate = useNavigate();
    return (
        <Column gap={10}>
            <Column gap={2}>
                <Typography textAlign="center" variant="h1">
                    {t('CreateStadiumRequest')}
                </Typography>
                <Typography
                    textAlign="center"
                    variant="subtitle1"
                    fontWeight={400}
                >
                    {t('TypeInStadiumInfo')}
                </Typography>
            </Column>
            <Column gap={2}>
                <Typography textAlign="center" variant="h4">
                    {t('CongratsStadiumRequestSent')}
                </Typography>
                <Typography textAlign="center" variant="body2" fontWeight={400}>
                    {t('TrackRequestsInDashboard')}
                </Typography>
            </Column>
            <Row justifyContent="center">
                <Button onClick={() => navigate('/')} width={200}>
                    {t('Home')}
                </Button>
            </Row>
        </Column>
    );
};

export default Complete;
