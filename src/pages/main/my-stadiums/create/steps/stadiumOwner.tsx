import { useState } from 'react';

import { Divider, Typography } from '@mui/material';

import { Button, Column, Image, Row } from '@/components';
import { Images } from '@/constants';
import { useTranslation } from '@/hooks';

import CreateStadium from '..';

const StadiumOwner = () => {
    const [initialPage, setInitialPage] = useState(true);
    const { t } = useTranslation('CreateStadium');

    const Continue = () => {
        setInitialPage(false);
    };

    if (!initialPage) return <CreateStadium />;

    return (
        <Column alignItems="center" gap={5}>
            <Column alignItems="center">
                <Typography variant="h1">{t('BecomeStadiumOwner')}</Typography>
                <Typography>{t('SelectRole')}</Typography>
            </Column>
            <Row
                flexWrap="wrap"
                gap={5}
                justifyContent="space-between"
                width="100%"
                alignItems="center"
            >
                <Column
                    flex={1}
                    gap={3}
                    alignItems="center"
                    justifyContent="center"
                >
                    <Typography variant="h4">{t('StadiumOwner')}</Typography>
                    <Typography variant="subtitle2" textAlign="center">
                        {t('ManageStadiums')}
                    </Typography>
                    <Button onClick={Continue} width={300}>
                        {t('Continue')}
                    </Button>
                </Column>
                <Divider orientation="vertical" />
                <Row flex={1} justifyContent="center" alignItems="center">
                    <Image
                        alt="image"
                        style={{
                            maxWidth: '100%',
                        }}
                        src={Images.Download}
                    />
                </Row>
            </Row>
        </Column>
    );
};

export default StadiumOwner;
