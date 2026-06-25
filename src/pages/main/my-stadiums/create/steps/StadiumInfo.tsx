import { useFormContext, useWatch } from 'react-hook-form';

import { Box, Typography } from '@mui/material';

import {
    Column,
    Dropzone,
    Input,
    InputPhone,
    Row,
    TimePicker,
} from '@/components';
import { useTranslation } from '@/hooks';

const StadiumInfo = () => {
    const methods = useFormContext();
    const { t } = useTranslation('CreateStadium');
    // Handle the cover photo selection
    const cover = useWatch({ control: methods.control, name: 'cover' });
    const handleCoverPhotoSelect = (id: string) => {
        methods.setValue('cover', id);
    };
    return (
        <Column gap={3}>
            {/* Title */}
            <Typography textAlign="center" variant="h1">
                {t('CreateStadiumRequest')}
            </Typography>

            {/* Subtitle */}
            <Typography textAlign="center" variant="subtitle1" fontWeight={400}>
                {t('TypeInStadiumInfo')}
            </Typography>

            <Row gap={3}>
                {/* Left Column - Form Inputs */}
                <Column flex={1} gap={3}>
                    <Row gap={2}>
                        <Input
                            name="name"
                            label={t('Name')}
                            required
                            variant="filled"
                        />
                    </Row>
                    <Row gap={2}>
                        <Input
                            name="email"
                            type="email"
                            label={t('Email')}
                            required
                            variant="filled"
                        />
                    </Row>
                    <Row gap={2}>
                        <InputPhone
                            name="phone"
                            label={t('PhoneNumber')}
                            required
                        />
                    </Row>
                    <Row gap={2}>
                        <Input
                            name="description"
                            label={t('Description')}
                            variant="filled"
                            multiline
                            minRows={8}
                            maxRows={10}
                        />
                    </Row>
                    <Row gap={2}>
                        <TimePicker
                            label={t('OpeningTime')}
                            name="opening_time"
                            minutesStep={15}
                            rules={{
                                required: t('requiredField'),
                            }}
                        />
                        <TimePicker
                            label={t('ClosingTime')}
                            name="closing_time"
                            minutesStep={15}
                            rules={{
                                required: t('requiredField'),
                            }}
                        />
                    </Row>
                </Column>

                {/* Right Column - Dropzones for Images */}
                <Column flex={1} gap={3}>
                    <Typography variant="h6">
                        {t('ChooseStadiumLogo')}
                    </Typography>
                    <Column gap={2} display="flex" alignItems="center">
                        <Dropzone
                            text={
                                <Box>
                                    <Typography variant="body1">
                                        <strong>{t('ClickToUpload')}</strong>{' '}
                                        <Typography
                                            variant="body2"
                                            color="textSecondary"
                                        >
                                            {t('OrDragAndDrop')}
                                        </Typography>
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="textSecondary"
                                    >
                                        SVG, PNG, JPG or GIF (max. 800×400px)
                                    </Typography>
                                </Box>
                            }
                            width={150}
                            height={150}
                            name="profile_image"
                        />
                    </Column>

                    {/* Stadium Images Dropzone */}
                    <Column>
                        <Typography variant="h6">
                            {t('ChooseStadiumImages')}
                        </Typography>
                        <Dropzone
                            gridTemplateMultipleFiles="repeat( auto-fit, minmax(150px, 1fr) );"
                            text={
                                <>
                                    <Row gap={1}>
                                        <Typography variant="body1">
                                            <strong>
                                                {t('ClickToUpload')}
                                            </strong>
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="textSecondary"
                                        >
                                            {t('OrDragAndDrop')}
                                        </Typography>
                                    </Row>
                                    <Typography
                                        variant="body2"
                                        color="textSecondary"
                                    >
                                        SVG, PNG, JPG or GIF (max. 800×400px)
                                    </Typography>
                                </>
                            }
                            name="files"
                            multiple
                            handleCoverPhotoSelect={handleCoverPhotoSelect}
                            coverPhotoId={cover}
                            maxFiles={4}
                        />
                    </Column>
                </Column>
            </Row>
        </Column>
    );
};

export default StadiumInfo;
