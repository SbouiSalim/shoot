import { Typography } from '@mui/material';

import { Column, Input, Row } from '@/components';
import { GoogleMaps } from '@/components/Commons/GoogleMaps/googleMaps';
import { useTranslation } from '@/hooks';

const StadiumLocation = () => {
    const { t } = useTranslation('CreateStadium');

    return (
        <Column gap={3}>
            <Typography textAlign="center" variant="h1">
                {t('CreateStadiumRequest')}
            </Typography>
            <Typography textAlign="center" variant="subtitle1" fontWeight={400}>
                {t('TypeInStadiumInfo')}
            </Typography>
            <Row gap={3}>
                <Column flex={1} gap={3}>
                    <Row gap={2}>
                        <Input
                            variant="filled"
                            name="address.custom_value"
                            label={t('City')}
                        />
                    </Row>

                    <Row gap={2}>
                        <Input
                            variant="filled"
                            name="address.latitude"
                            label={t('Latitude')}
                        />
                        <Input
                            variant="filled"
                            name="address.longitude"
                            label={t('Longitude')}
                        />
                    </Row>
                </Column>
                <Column flex={1}>
                    <GoogleMaps
                        nameLng="address.longitude"
                        nameLat="address.latitude"
                        nameAddress="address.custom_value"
                    />
                </Column>
            </Row>
        </Column>
    );
};

export default StadiumLocation;
