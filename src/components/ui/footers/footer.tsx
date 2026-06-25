import { Divider, Typography } from '@mui/material';

import { Row } from '@/components';
import { useTranslation } from '@/hooks';
import { Vite_Version } from '@/utils/constants';

import { Container } from './footer.styles';

import moment from 'moment';

const Footer = () => {
    const { t } = useTranslation('Footer');
    //render
    return (
        <Container>
            <Divider />
            <Row
                justifyContent="space-between"
                sx={(theme) => ({
                    paddingX: 2,
                    [theme.breakpoints.down('sm')]: {
                        flexDirection: 'column',
                        padding: 0,
                    },
                })}
            >
                <Typography
                    variant="body1"
                    whiteSpace="nowrap"
                    textAlign="center"
                >
                    {`${t('CopyRight')}  ${moment().year()}  ${t('AllRightReserved')}`}
                </Typography>

                <Typography
                    variant="body1"
                    whiteSpace="nowrap"
                    textAlign="center"
                >
                    V{Vite_Version}
                </Typography>

                <Row gap={2} justifyContent="center">
                    <Typography variant="body1" whiteSpace="nowrap">
                        {t('Terms')}
                    </Typography>
                    <Divider orientation="vertical" />
                    <Typography variant="body1" whiteSpace="nowrap">
                        {t('Privacy')}
                    </Typography>
                </Row>
            </Row>
        </Container>
    );
};

export { Footer };
