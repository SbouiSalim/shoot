import { Box, Divider, Typography } from '@mui/material';

import { Column, Image, Input, Row, } from '@/components';
import { Images } from '@/constants';
import { useTranslation } from '@/hooks';


const StadiumPrice = () => {
    const { t } = useTranslation('CreateStadium');



    return (
        <Column gap={3}>
            <Typography textAlign="center" variant="h1">
                {t('CreateStadiumRequest')}
            </Typography>
            <Typography textAlign="center" variant="subtitle1" fontWeight={400}>
                {t('TypeInStadiumInfo')}
            </Typography>
            <Row alignItems={'center'} gap={3} wrap>
                <Column flex={1} gap={3} minWidth="300px">
                    <Column gap={3}>
                        <Input
                            variant="filled"
                            name="academy_registration_fee"
                            label={t('RegistrationFee')}
                            type="number"
                            min={1}
                        />
                        <Row gap={2}>
                            <Input
                                variant="filled"
                                name="academy_monthly_price"
                                label={t('MonthlyPrice')}
                                type="number"
                                min={1}
                            />
                            <Input
                                variant="filled"
                                name="academy_insurance_price"
                                label={t('InsurancePrice')}
                                type="number"
                                min={1}
                            />
                        </Row>
                    </Column>
                    <Divider />
                    <Row gap={2}>
                        <Input
                            variant="filled"
                            name="turf_details.name"
                            label={t('TurfName')}
                        />
                    </Row>

                    <Row gap={2}>
                        <Input
                            variant="filled"
                            name="turf_details.description"
                            label={t('TurfDescription')}
                            required
                            multiline
                            minRows={3}
                            maxRows={5}
                        />
                    </Row>
                    <Row gap={2}>
                        <Input
                            variant="filled"
                            name="turf_details.length"
                            label={t('HeightInCentimeters')}
                            required
                            type="number"
                            min={1}
                        />
                        <Input
                            variant="filled"
                            name="turf_details.width"
                            label={t('WidthInCentimeters')}
                            required
                            type="number"
                            min={1}
                        />
                    </Row>
                    <Row gap={2}>
                        <Input
                            variant="filled"
                            name="turf_details.price"
                            label={t('Price')}
                            required
                            type="number"
                            min={1}
                        />
                        <Input
                            variant="filled"
                            name="turf_details.players_capacity"
                            label={t('PlayersCapacity')}
                            required
                            type="number"
                            min={1}
                        />
                    </Row>
                </Column>
                <Row flex={1} justifyContent="center">
                    <Box
                        sx={{
                            position: 'relative',
                            paddingTop: '60px',
                            height: 600,
                        }}
                    >
                        <Image src={Images.Field} height="600px" alt="image" />
                        <Box
                            position="absolute"
                            top={0}
                            sx={{
                                left: '50%',
                                transform: 'translateX(-50%)',
                            }}
                        >
                            <Input
                                noHelperTextSpace
                                size="small"
                                width={100}
                                name="turf_details.length"
                                required
                                type="number"
                                endAdornment="m"
                                max={999999}
                                min={1}
                            />
                        </Box>
                        <Box
                            position="absolute"
                            sx={{
                                insetInlineEnd: -120,
                                top: '50%',
                            }}
                        >
                            <Input
                                noHelperTextSpace
                                width={100}
                                size="small"
                                name="turf_details.width"
                                required
                                type="number"
                                endAdornment="m"
                                max={999999}
                                min={1}
                            />
                        </Box>
                    </Box>
                </Row>
            </Row>
        </Column>
    );
};

export default StadiumPrice;
