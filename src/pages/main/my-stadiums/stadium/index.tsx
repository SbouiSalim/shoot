import { FormProvider, useForm } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Box, IconButton, Typography, useTheme } from '@mui/material';

import { TurfStatus } from './styles';
import { DefaultButton } from './styles';

import { turfProps } from './types';

import EditStadium from '@/Assets/Svg/editStadium';
import Position from '@/Assets/Svg/position';
import { BackButton, Button, Column, Image, Row, Table } from '@/components';
import { GoogleMaps } from '@/components/Commons/GoogleMaps/googleMaps';
import { ColumnConfig } from '@/components/Commons/Table/types';
import { Svgs } from '@/constants';
import {
    useGetMyStadiumQuery,
    useMakeDefaultStadiumMutation,
    useUpdateMyTurfStatusMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import moment from 'moment';
import { toast } from 'sonner';

const MyStadium = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation('Stadiums');

    const methods = useForm<{ lat: string | number; long: string | number }>({
        defaultValues: {
            lat: '',
            long: '',
        },
    });

    const { data, loading, refetch } = useGetMyStadiumQuery({
        fetchPolicy: 'cache-and-network',
        variables: {
            uniqueInput: { id: id || '' },
        },
        onCompleted: (data) => {
            methods.reset({
                lat: data.myStadium?.address?.latitude || '',
                long: data.myStadium?.address?.longitude || '',
            });
        },
    });

    const [updateStatusTurf] = useUpdateMyTurfStatusMutation();

    const stadium = data?.myStadium;

    const handleUpdateTurfStatus = (turfId: string) => {
        updateStatusTurf({
            variables: { input: { id: turfId } },
            onCompleted: () => {
                toast.success('Turf status updated');
                refetch();
            },
        });
    };
    const [makeDefaultMutation] = useMakeDefaultStadiumMutation();
    // Function
    const onMakeDefault =
        (id: string) =>
        (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
            e.stopPropagation();
            makeDefaultMutation({
                variables: { input: { id } },
                onCompleted: () => {
                    toast.success('Stadium set as default successfully');
                    refetch();
                },
                onError: (error) => getErrorMessage(error),
            });
        };

    const columns: ColumnConfig<turfProps>[] = [
        {
            type: 'text',
            header: t('Name'),
            field: 'name',
            format: (value: any) => value || '-',
        },
        {
            type: 'text',
            header: t('Type'),
            field: 'type',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (value: any) => t(value) || '-',
        },
        {
            type: 'text',
            header: t('Price'),
            field: 'price',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (value: any) => value || '-',
        },
        {
            type: 'text',
            header: t('PlayersCapacity'),
            field: 'players_capacity',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (value: any) => value || '0',
        },
        {
            type: 'text',
            header: t('Width'),
            field: 'width',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (value: any) => value || '0',
        },
        {
            type: 'text',
            header: t('Length'),
            field: 'length',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (value: any) => value || '0',
        },
        {
            type: 'node',
            header: t('Status'),
            field: 'status',
            headerAlign: 'center',
            cellAlign: 'center',
            render: (row) => (
                <TurfStatus status={row.status}>{row.status}</TurfStatus>
            ),
        },
        {
            type: 'text',
            header: t('CreatedAt'),
            field: 'created_at',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (value: any) => moment(value).format('YYYY-MM-DD HH:mm:ss'),
        },
        {
            type: 'actions',
            header: t('Action'),
            field: 'turf_id',
            headerAlign: 'end',
            cellAlign: 'end',
            getActions: (row) => {
                const actions = [
                    {
                        icon: <Svgs.Edit />,
                        onClick: () =>
                            navigate(
                                `/my-stadiums/${id}/edit-truf/${row.turf_id}`,
                            ),
                        tooltip: t('Edit'),
                    },
                    {
                        icon: <Svgs.Trash />,
                        onClick: () => {},
                        tooltip: t('Delete'),
                    },
                ];

                if (row.status !== 'ACTIVE') {
                    actions.push({
                        icon: <CheckCircleIcon color="success" />,
                        onClick: () => handleUpdateTurfStatus(row.turf_id),
                        tooltip: t('ActivateTurf'),
                    });
                }

                return actions;
            },
        },
    ];
    const theme = useTheme();
    return (
        <Column flex={1} gap="50px">
            <Row justifyContent="space-between" alignItems="center">
                <BackButton />
                <Typography variant="subtitle1">
                    {t('StadiumDetails')}
                </Typography>
                <DefaultButton
                    style={{
                        border: stadium?.is_default ? '1px solid #AFEA01' : '',
                    }}
                    onClick={
                        stadium ? onMakeDefault(stadium?.stadium_id) : () => {}
                    }
                >
                    {stadium?.is_default ? (
                        <>
                            {t('Default')}{' '}
                            <CheckCircleIcon style={{ fill: '#AFEA01' }} />
                        </>
                    ) : (
                        <>
                            {t('SetAsDefault')} <RadioButtonUncheckedIcon />
                        </>
                    )}
                </DefaultButton>
            </Row>
            <Column
                sx={{
                    [theme.breakpoints.down('md')]: {
                        flexDirection: 'column',
                        maxWidth: '1000px',
                        width: '100%',
                    },
                }}
                gap={2}
            >
                <Box sx={{ position: 'relative', width: '100%' }}>
                    <Image
                        src={stadium?.cover?.url}
                        height="450px"
                        width="100%"
                        alt="image"
                        style={{ aspectRatio: '7/4 !important' }}
                        objectFit="cover"
                    />
                    <Box
                        sx={{
                            borderRadius: '50%',
                            border: '2px solid #AFEA01',
                            position: 'absolute',
                            right: '10px',
                            bottom: '10px',
                            width: '150px',
                            height: '150px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                        }}
                    >
                        <Image
                            alt="image"
                            src={stadium?.logo?.url}
                            width="150px"
                            height="150px"
                            objectFit="cover"
                        />
                    </Box>
                </Box>
                <Row alignItems="center" justifyContent="space-between">
                    <Typography color="secondary">{t('Stadium')}</Typography>
                    <Box sx={{ background: '#343434', borderRadius: '8px' }}>
                        <IconButton
                            onClick={() => navigate(`/my-stadiums/${id}/edit`)}
                        >
                            <EditStadium />
                        </IconButton>
                    </Box>
                </Row>
                <Row gap={2} alignItems="center">
                    <Typography
                        textOverflow="ellipsis"
                        whiteSpace="nowrap"
                        variant="subtitle1"
                        sx={{ textTransform: 'capitalize' }}
                        maxWidth="auto"
                        overflow="hidden"
                    >
                        {stadium?.name || '-'}
                    </Typography>
                </Row>
                <Column gap={1} alignItems="start">
                    <Typography variant="subtitle2" maxWidth={280}>
                        {t('StadiumDescription')}
                    </Typography>
                    <Typography color="#8A8A8A" variant="body1">
                        {stadium?.description || '-'}
                    </Typography>
                </Column>
                {stadium?.images && stadium?.images?.data?.length > 1 && (
                    <>
                        <Typography variant="subtitle2" maxWidth={280}>
                            {t('StadiumPhotos')}
                        </Typography>
                        <Box display="flex" maxWidth={280} gap={2}>
                            {stadium.images.data.map((image, index) => (
                                <Image
                                    key={index}
                                    height="184px"
                                    width="304px"
                                    objectFit="fill"
                                    borderRadius="12px"
                                    src={image.url}
                                    alt="image"
                                />
                            ))}
                        </Box>
                    </>
                )}

                <Typography variant="subtitle2" maxWidth={280}>
                    {t('StadiumLocation')}
                </Typography>
                <Row gap={2}>
                    <Position />
                    <Typography variant="body2">
                        {stadium?.address?.custom_value || '-'}
                    </Typography>
                </Row>
                <FormProvider {...methods}>
                    <GoogleMaps readOnly nameLng="long" nameLat="lat" />
                </FormProvider>
                <Column gap={1}>
                    <Row justifyContent="space-between">
                        <Typography variant="subtitle2" maxWidth={280}>
                            {t('StadiumTartan')}
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() =>
                                navigate(`/my-stadiums/${id}/create-turf`)
                            }
                        >
                            {t('AddTartan')}
                        </Button>
                    </Row>
                    <Box>
                        <Table
                            columns={columns}
                            loading={loading}
                            data={stadium?.turfs?.data || []}
                            count={stadium?.turfs?.pageInfo?.totalCount || 0}
                            Index={1}
                        />
                    </Box>
                </Column>
            </Column>
        </Column>
    );
};

export default MyStadium;
