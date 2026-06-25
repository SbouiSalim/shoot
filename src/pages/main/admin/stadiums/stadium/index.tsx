import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import {
    Avatar,
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    Paper,
    Typography,
    useMediaQuery,
} from '@mui/material';

import Position from '@/Assets/Svg/position';
import {
    BackButton,
    Button,
    Column,
    Form,
    Image,
    Input,
    Row,
    Select,
} from '@/components';
import { GoogleMaps } from '@/components/Commons/GoogleMaps/googleMaps';
import { SwitchElement } from '@/components/Commons/switchElement';
import {
    UpdateStadiumStatusInput,
    useGetStadiumQuery,
    useUpdateStadiumStatusMutation,
} from '@/graphql/types';
import { getErrorMessage, getStatusColor, getTextStatusColor } from '@/helpers';
import { useTheme, useTranslation } from '@/hooks';

import { toast } from 'sonner';

type FormProps = UpdateStadiumStatusInput;

const Stadium = () => {
    const { id } = useParams();
    const { t } = useTranslation('Stadiums');
    const { theme } = useTheme();
    const navigate = useNavigate();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const methods = useForm<FormProps>({
        defaultValues: {
            note: undefined,
            status: 'ACTIVE',
            has_academy_feature: false,
            has_employment_feature: false,
            has_online_payment: false,
        },
    });

    // Queries and Mutations
    const { data } = useGetStadiumQuery({
        variables: { uniqueInput: { id: id || '' } },
        fetchPolicy: 'cache-and-network',
        onCompleted: () => {
            methods.setValue('status', data?.stadium?.status || 'ACTIVE');
            methods.setValue(
                'has_academy_feature',
                data?.stadium?.has_academy_feature || false,
            );
            methods.setValue(
                'has_employment_feature',
                data?.stadium?.has_employment_feature || false,
            );
            methods.setValue(
                'has_online_payment',
                data?.stadium?.has_online_payment || false,
            );
        },
        onError: (error) => getErrorMessage(error),
    });

    const [updateStatus, { loading: updating }] =
        useUpdateStadiumStatusMutation();

    // Functions
    const onSubmit: SubmitHandler<FormProps> = async (data) => {
        updateStatus({
            variables: {
                input: { ...data, stadium_id: id || '' },
            },
            onCompleted: () => {
                toast.success(t('StadiumStatusUpdatedSuccessfully'));
                navigate('/admin/stadiums');
            },
            onError: (error) => getErrorMessage(error),
        });
    };

    return (
        <Box
            sx={{
                mx: 'auto',
            }}
        >
            <Box sx={{ mb: { xs: 2, md: 2 }, p: { xs: 1, sm: 2 } }}>
                <Row
                    gap={2}
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ mb: 1 }}
                >
                    <BackButton />
                    <Typography
                        variant={isMobile ? 'h6' : 'h5'}
                        fontWeight={600}
                        color="textPrimary"
                    >
                        {t('StadiumDetails')}
                    </Typography>

                    {data?.stadium?.status && (
                        <Box sx={{ mb: 1 }}>
                            <Chip
                                label={t(data.stadium.status)}
                                variant="outlined"
                                sx={{
                                    backgroundColor:
                                        getStatusColor(data.stadium.status) +
                                        ' !important',
                                    color: getTextStatusColor(
                                        data.stadium.status,
                                    ),
                                    borderRadius: '16px',
                                    minWidth: '100px',
                                    variant: 'filled',
                                }}
                            />
                        </Box>
                    )}
                </Row>
            </Box>

            <Box
                display="flex"
                flexDirection={{ xs: 'column', lg: 'row' }}
                sx={{ px: { xs: 1, sm: 2 } }}
                gap={2}
            >
                <Box flex={1} sx={{ width: { xs: '100%', lg: '40%' } }}>
                    <Card elevation={2} sx={{ p: { xs: 2, sm: 3 } }}>
                        <CardContent>
                            <Typography
                                variant="h6"
                                gutterBottom
                                fontWeight={600}
                            >
                                {t('UpdateStadiumStatus')}
                            </Typography>
                            <Form methods={methods} onSubmit={onSubmit}>
                                <Column gap={2}>
                                    <Select
                                        name="status"
                                        label={t('Status')}
                                        data={[
                                            'ACTIVE',
                                            'BLOCKED',
                                            'IN_REVIEW',
                                            'PENDING',
                                            'REJECTED',
                                            'UPDATE_REQUESTED',
                                        ]}
                                        getOptionLabel={(item) => t(item)}
                                        getOptionValue={(item) => item}
                                    />
                                    <Input
                                        name="note"
                                        label={t('Note')}
                                        multiline
                                        rows={3}
                                    />

                                    <Divider sx={{ my: 1 }} />
                                    <Typography
                                        variant="subtitle1"
                                        fontWeight={600}
                                        sx={{ mb: 1 }}
                                    >
                                        {t('Features')}
                                    </Typography>

                                    <SwitchElement
                                        name="has_academy_feature"
                                        label={t('Academy Feature')}
                                    />
                                    <SwitchElement
                                        name="has_employment_feature"
                                        label={t('Employment Feature')}
                                    />
                                    <SwitchElement
                                        name="has_online_payment"
                                        label={t('Online Payment')}
                                    />

                                    <Button
                                        variant="contained"
                                        type="submit"
                                        loading={updating}
                                        fullWidth
                                        size={isMobile ? 'medium' : 'large'}
                                        sx={{ mt: 2 }}
                                    >
                                        {t('Update')}
                                    </Button>
                                </Column>
                            </Form>
                        </CardContent>
                    </Card>
                </Box>

                <Box
                    flex={2}
                    display="flex"
                    sx={{ width: { xs: '100%', lg: '60%' } }}
                >
                    <Column width="100%" gap={2}>
                        <Card elevation={2}>
                            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                <Box
                                    display="flex"
                                    flexDirection={{ xs: 'column', lg: 'row' }}
                                    gap={2}
                                >
                                    {/* Stadium Basic Info */}
                                    <Box flex={1}>
                                        <Column gap={2}>
                                            <Typography
                                                color="text.secondary"
                                                variant="overline"
                                                fontWeight={600}
                                            >
                                                {t('StadiumInformation')}
                                            </Typography>
                                            <Typography
                                                variant={isMobile ? 'h6' : 'h5'}
                                                fontWeight={600}
                                                sx={{
                                                    textTransform: 'capitalize',
                                                    wordBreak: 'break-word',
                                                }}
                                            >
                                                {data?.stadium?.name || '-'}
                                            </Typography>
                                        </Column>
                                    </Box>

                                    <Box flex={1}>
                                        <Column gap={2}>
                                            <Typography
                                                color="text.secondary"
                                                variant="overline"
                                                fontWeight={600}
                                            >
                                                {t('StadiumOwner')}
                                            </Typography>
                                            <Row gap={2} alignItems="center">
                                                <Avatar
                                                    src={
                                                        data?.stadium?.user
                                                            ?.profile_image?.url
                                                    }
                                                    sx={{
                                                        width: {
                                                            xs: 40,
                                                            sm: 50,
                                                        },
                                                        height: {
                                                            xs: 40,
                                                            sm: 50,
                                                        },
                                                        border: `2px solid ${theme.palette.primary.main}`,
                                                    }}
                                                />
                                                <Column>
                                                    <Typography
                                                        fontWeight={600}
                                                        variant="body1"
                                                    >
                                                        {data?.stadium?.user
                                                            ?.first_name +
                                                            ' ' +
                                                            data?.stadium?.user
                                                                ?.last_name}
                                                    </Typography>
                                                    <Typography
                                                        color="text.secondary"
                                                        variant="body2"
                                                    >
                                                        {t('StadiumOwner')}
                                                    </Typography>
                                                </Column>
                                            </Row>
                                        </Column>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                        <Card elevation={2}>
                            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                <Typography
                                    color="text.secondary"
                                    variant="overline"
                                    fontWeight={600}
                                    gutterBottom
                                >
                                    {t('StadiumDescription')}
                                </Typography>
                                <Typography
                                    variant="body1"
                                    sx={{ lineHeight: 1.6 }}
                                >
                                    {data?.stadium?.description ||
                                        t('NoDescriptionAvailable')}
                                </Typography>
                            </CardContent>
                        </Card>
                        {data?.stadium?.images?.data &&
                            data.stadium.images.data.length > 0 && (
                                <Card elevation={2}>
                                    <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                        <Typography
                                            color="text.secondary"
                                            variant="overline"
                                            fontWeight={600}
                                            gutterBottom
                                        >
                                            {t('StadiumPhotos')}
                                        </Typography>
                                        <Box
                                            display="flex"
                                            flexDirection={{
                                                xs: 'column',
                                                lg: 'row',
                                            }}
                                            gap={1}
                                            flexWrap="wrap"
                                            sx={{ mt: 0.5 }}
                                        >
                                            {data.stadium.images.data.map(
                                                (image, index) => (
                                                    <Box
                                                        key={index}
                                                        sx={{
                                                            width: {
                                                                xs: '100%',
                                                                sm: '220px',
                                                            },
                                                            mb: 1,
                                                            mr: 1,
                                                        }}
                                                    >
                                                        <Paper
                                                            elevation={3}
                                                            sx={{
                                                                borderRadius: 2,
                                                                overflow:
                                                                    'hidden',
                                                                aspectRatio:
                                                                    '16/9',
                                                                width: '100%',
                                                            }}
                                                        >
                                                            <Image
                                                                height="100%"
                                                                width="100%"
                                                                objectFit="cover"
                                                                src={image.url}
                                                                alt={`Stadium image ${index + 1}`}
                                                            />
                                                        </Paper>
                                                    </Box>
                                                ),
                                            )}
                                        </Box>
                                    </CardContent>
                                </Card>
                            )}
                        <Card elevation={2}>
                            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                <Typography
                                    color="text.secondary"
                                    variant="overline"
                                    fontWeight={600}
                                    gutterBottom
                                >
                                    {t('StadiumLocation')}
                                </Typography>

                                <Row gap={2} alignItems="center" sx={{ mb: 2 }}>
                                    <Position />
                                    <Typography variant="body1">
                                        {data?.stadium?.address?.custom_value ||
                                            t('NoAddressAvailable')}
                                    </Typography>
                                </Row>

                                <Box
                                    sx={{
                                        height: { xs: 250, sm: 300 },
                                        borderRadius: 2,
                                        overflow: 'hidden',
                                        '& > div': {
                                            borderRadius: 2,
                                        },
                                    }}
                                >
                                    <FormProvider {...methods}>
                                        <GoogleMaps
                                            readOnly
                                            nameLng="long"
                                            nameLat="lat"
                                            nameAddress="address"
                                        />
                                    </FormProvider>
                                </Box>
                            </CardContent>
                        </Card>
                    </Column>
                </Box>
            </Box>
        </Box>
    );
};

export default Stadium;
