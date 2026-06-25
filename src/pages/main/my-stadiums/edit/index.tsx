import { SubmitHandler, useForm, useWatch } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';

import { FormProps } from './types';

import {
    BackButton,
    Button,
    Column,
    Dropzone,
    Form,
    Input,
    InputPhone,
    Row,
    TimePicker,
} from '@/components';
import { GoogleMaps } from '@/components/Commons/GoogleMaps/googleMaps';
import {
    useGetMyStadiumQuery,
    useUpdateStadiumMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { toast } from 'sonner';

export const EditStadium = () => {
    const { id } = useParams();
    const [updateStadium, { loading }] = useUpdateStadiumMutation();
    const navigate = useNavigate();
    const { t } = useTranslation('CreateStadium');
    const methods = useForm<FormProps>({
        defaultValues: {
            address: {
                latitude: 0,
                longitude: 0,
            },
            opening_time: '',
            closing_time: '',
            email: '',
            name: '',
            description: '',
            files: [],
            phone: '',
            logo: null,
            academy_insurance_price: '',
            academy_monthly_price: '',
            academy_registration_fee: '',
            max_allowed_absences: 0,
        },
    });

    const cover = useWatch({ control: methods.control, name: 'cover' });
    //Queries
    const data = useGetMyStadiumQuery({
        fetchPolicy: 'cache-and-network',
        variables: {
            uniqueInput: { id: id || '' },
        },
        onCompleted: (data) => {
            methods.reset({
                address: {
                    latitude: data?.myStadium?.address?.latitude || 0,
                    longitude: data?.myStadium?.address?.longitude || 0,
                },
                opening_time: new Date(data?.myStadium?.opening_time || ''),
                closing_time: new Date(data?.myStadium?.closing_time || ''),
                email: data?.myStadium?.email || '',
                name: data?.myStadium?.name || '',
                description: data?.myStadium?.description || '',
                files: data?.myStadium?.images.data,
                phone: data?.myStadium?.phone || '',
                logo: data?.myStadium?.logo,
                cover: data?.myStadium?.cover?.id,
                academy_insurance_price:
                    data.myStadium?.academy_insurance_price?.toString() || '',
                academy_monthly_price:
                    data.myStadium?.academy_monthly_price?.toString() || '',
                academy_registration_fee:
                    data.myStadium?.academy_registration_fee?.toString() || '',
                max_allowed_absences: data.myStadium?.max_allowed_absences || 0,
            });
        },
    });
    console.log(data.data?.myStadium);
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

    const onSubmit: SubmitHandler<FormProps> = async (formData) => {
        const Blobs = formData?.files?.filter((item) => item?.size);
        const nonBlobs = formData?.files?.filter((item) => !item?.size);
        const source = Blobs.find((item) => item?.id === formData?.cover)
            ? 'ORDER_INDEX'
            : 'FILE_ID';

        const file_id_or_index =
            source === 'FILE_ID'
                ? nonBlobs?.find((x) => x?.id === formData?.cover)?.id
                : Blobs?.findIndex((x) => x?.id === formData?.cover).toString();

        const images_to_delete = data.data?.myStadium?.images.data
            .filter((x) => !nonBlobs.map((y) => y?.id).includes(x.id))
            .map((x) => x.id);
        await updateStadium({
            variables: {
                input: {
                    stadium_id: id || '',
                    name: formData?.name,
                    email: formData?.email,
                    description: formData?.description,
                    phone: formData?.phone,
                    address: {
                        latitude: +formData?.address?.latitude,
                        longitude: +formData?.address?.longitude,
                    },
                    logo: formData.logo?.size ? formData.logo : undefined,
                    images: Blobs,
                    ...(file_id_or_index && {
                        cover_selection: {
                            file_id_or_index,
                            source,
                        },
                    }),
                    images_to_delete: images_to_delete?.length
                        ? images_to_delete
                        : undefined,
                    closing_time: new Date(formData?.closing_time),
                    opening_time: new Date(formData?.opening_time),
                    academy_insurance_price: +formData?.academy_insurance_price,
                    academy_monthly_price: +formData?.academy_monthly_price,
                    academy_registration_fee:
                        +formData?.academy_registration_fee,
                    max_allowed_absences:
                        Number(formData?.max_allowed_absences) || 0,
                },
            },
            onCompleted: () => {
                toast.success('Success');
                navigate('/my-stadiums');
            },
            onError: (error) => getErrorMessage(error),
        });
    };

    const handleCoverPhotoSelect = (id: string) => {
        methods.setValue('cover', id);
    };

    return (
        <Form
            methods={methods}
            sx={{
                display: 'flex',
                gap: 3,
                flexDirection: 'column',
                padding: 3,
                justifyContent: 'center',
            }}
            onSubmit={onSubmit}
        >
            <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
            >
                <BackButton />
                <Typography textAlign="center" variant="h1">
                    Update Stadium
                </Typography>
                <Button variant="contained" type="submit" loading={loading}>
                    Update
                </Button>
            </Box>

            <Column gap={3}>
                <Row
                    gap={3}
                    sx={{
                        flexDirection: isSmallScreen ? 'column' : 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Column flex={1} gap={3}>
                        <Typography>Information Stadium</Typography>
                        <Row gap={2}>
                            <Input
                                name="name"
                                label="Name"
                                required
                                variant="filled"
                                fullWidth
                            />
                        </Row>
                        <Row gap={2}>
                            <Input
                                name="email"
                                type="email"
                                label="Email"
                                required
                                variant="filled"
                                fullWidth
                            />
                        </Row>
                        <Row gap={2}>
                            <InputPhone
                                name="phone"
                                label="Phone Number"
                                required
                                fullWidth
                            />
                        </Row>
                        <Row gap={2}>
                            <Input
                                name="description"
                                label="Description"
                                variant="filled"
                                multiline
                                minRows={4}
                                maxRows={6}
                                fullWidth
                            />
                        </Row>
                        <Row gap={2}>
                            <TimePicker
                                label="Opening Time"
                                name="opening_time"
                                minutesStep={15}
                                rules={{ required: 'Required field' }}
                                fullWidth
                            />
                            <TimePicker
                                label="Closing Time"
                                name="closing_time"
                                minutesStep={15}
                                rules={{ required: 'Required field' }}
                                fullWidth
                            />
                        </Row>
                    </Column>
                    <Column flex={1} gap={3}>
                        <Typography>Choose your Stadium Logo</Typography>
                        <Column gap={2} display="flex" alignItems="center">
                            <Dropzone
                                text={'Click to upload'}
                                width={150}
                                height={150}
                                name="logo"
                            />
                        </Column>
                        <Column>
                            <Typography>Choose your Stadium Images</Typography>
                            <Dropzone
                                gridTemplateMultipleFiles="repeat( auto-fit, minmax(150px, 1fr) );"
                                text={'Click to upload'}
                                coverPhotoId={cover}
                                name="files"
                                handleCoverPhotoSelect={handleCoverPhotoSelect}
                                multiple
                            />
                        </Column>
                    </Column>
                </Row>

                <Row gap={2}>
                    <Column gap={1} flex={1}>
                        <Typography>Academy Fees</Typography>
                        <Column gap={3}>
                            <Input
                                variant="filled"
                                name="academy_registration_fee"
                                label={t('RegistrationFee')}
                                type="number"
                                min={1}
                            />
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
                            <Input
                                variant="filled"
                                name="max_allowed_absences"
                                label={t('MaxAllowedAbsences')}
                                type="number"
                                min={0}
                                max={8}
                            />
                        </Column>
                    </Column>
                    <Column flex={1} gap={1}>
                        <Typography>Information Location</Typography>
                        <Column gap={3}>
                            <Row gap={2}>
                                <Input
                                    variant="filled"
                                    name="address.latitude"
                                    label="Latitude"
                                    fullWidth
                                />
                                <Input
                                    variant="filled"
                                    name="address.longitude"
                                    label="Longitude"
                                    fullWidth
                                />
                            </Row>
                            <GoogleMaps
                                nameLng="address.longitude"
                                nameLat="address.latitude"
                            />
                        </Column>
                    </Column>
                </Row>
            </Column>
        </Form>
    );
};
