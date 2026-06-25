import { MouseEventHandler } from 'react';

import { useNavigate } from 'react-router-dom';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Alert, Box, Typography } from '@mui/material';

import { Card, DefaultButton, ImageContainer, Tag } from './styles';

import { Button, Column, Image, Row } from '@/components';
import Loading from '@/components/Commons/Loading/loading';
import {
    useGetMyStadiumsQuery,
    useMakeDefaultStadiumMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useAuth, useTranslation } from '@/hooks';

import moment from 'moment';

const Stadiums = () => {
    const { t } = useTranslation('MyStadiums'); // Adjust the namespace as needed
    const { swicthProfile, User } = useAuth();
    const navigate = useNavigate();
    const [makeDefaultMutation] = useMakeDefaultStadiumMutation();
    const { data, refetch, error, loading } = useGetMyStadiumsQuery({
        fetchPolicy: 'network-only',
        errorPolicy: 'all',
    });

    console.log(data?.myStadiums.data);

    const MakeStadiumActive =
        (id: string): MouseEventHandler<HTMLButtonElement> =>
        (event) => {
            event.stopPropagation();
            swicthProfile(id);
            refetch();
        };

    const onMakeDefault =
        (id: string): MouseEventHandler<HTMLButtonElement> =>
        (event) => {
            event.stopPropagation();
            makeDefaultMutation({
                variables: { input: { id } },
                onCompleted: () => {
                    refetch();
                },
                onError: (error) => getErrorMessage(error),
            });
        };

    // Check if no stadium is currently selected
    const noStadiumSelected = !User?.currentStadium?.stadium_id;

    // Handle loading state
    if (loading) {
        return (
            <Column gap={3}>
                <Row alignItems="start" justifyContent="space-between">
                    <Column>
                        <Typography variant="h3" fontWeight={400}>
                            {t('Stadiums')}
                        </Typography>
                        <Typography variant="body2" fontWeight={300}>
                            {t('ViewYourCurrentAvailableStadiums')}
                        </Typography>
                    </Column>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/my-stadiums/create')}
                    >
                        {t('AddNewStadium')}
                    </Button>
                </Row>
                <Box
                    display="grid"
                    gridTemplateColumns="repeat(auto-fit, minmax(450px, 1fr))"
                    gap={3}
                >
                    <Typography>Loading stadiums...</Typography>
                </Box>
            </Column>
        );
    }

    // Handle error state
    if (error) {
        return (
            <Column gap={3}>
                <Row alignItems="start" justifyContent="space-between">
                    <Column>
                        <Typography variant="h3" fontWeight={400}>
                            {t('Stadiums')}
                        </Typography>
                        <Typography variant="body2" fontWeight={300}>
                            {t('ViewYourCurrentAvailableStadiums')}
                        </Typography>
                    </Column>
                    <Button
                        variant="contained"
                        onClick={() => navigate('/my-stadiums/create')}
                    >
                        {t('AddNewStadium')}
                    </Button>
                </Row>
                <Alert severity="error" sx={{ mb: 2 }}>
                    <Typography variant="body2">
                        {error.message ||
                            'An error occurred while loading stadiums. Please try again.'}
                    </Typography>
                </Alert>
                <Box
                    display="grid"
                    gridTemplateColumns="repeat(auto-fit, minmax(450px, 1fr))"
                    gap={3}
                >
                    <Loading />
                </Box>
            </Column>
        );
    }

    return (
        <Column gap={3}>
            {noStadiumSelected && (
                <Alert severity="info" sx={{ mb: 2 }}>
                    <Typography variant="body2">
                        {t('NoStadiumSelectedMessage') ||
                            'No stadium is currently selected. Please activate a stadium to access other pages.'}
                    </Typography>
                </Alert>
            )}

            <Row alignItems="start" justifyContent="space-between">
                <Column>
                    <Typography variant="h3" fontWeight={400}>
                        {t('Stadiums')}
                    </Typography>
                    <Typography variant="body2" fontWeight={300}>
                        {t('ViewYourCurrentAvailableStadiums')}
                    </Typography>
                </Column>
                <Button
                    variant="contained"
                    onClick={() => navigate('/my-stadiums/create')}
                >
                    {t('AddNewStadium')}
                </Button>
            </Row>

            <Box
                display="grid"
                gridTemplateColumns="repeat(auto-fit, minmax(450px, 1fr))"
                gap={3}
            >
                {data?.myStadiums.data?.map((item) => (
                    <Card
                        elevation={0}
                        key={item.stadium_id}
                        onClick={() =>
                            navigate(`/my-stadiums/${item.stadium_id}`)
                        }
                    >
                        <Box sx={{ position: 'relative' }}>
                            <Row
                                gap={2}
                                alignItems="center"
                                sx={{
                                    position: 'absolute',
                                    top: 10,
                                    insetInlineStart: 10,
                                }}
                            >
                                <DefaultButton
                                    onClick={onMakeDefault(item?.stadium_id)}
                                    style={{
                                        border: item.is_default
                                            ? '1px solid #AFEA01'
                                            : '',
                                    }}
                                >
                                    {t('Default')}
                                    {item?.is_default ? (
                                        <CheckCircleIcon
                                            style={{ fill: '#AFEA01' }}
                                        />
                                    ) : (
                                        <RadioButtonUncheckedIcon />
                                    )}
                                </DefaultButton>
                            </Row>
                            <Row
                                gap={2}
                                alignItems="center"
                                sx={{
                                    position: 'absolute',
                                    top: 10,
                                    insetInlineEnd: 10,
                                }}
                            >
                                <DefaultButton
                                    onClick={MakeStadiumActive(
                                        item?.stadium_id,
                                    )}
                                    style={{
                                        border:
                                            item.stadium_id ===
                                            User?.currentStadium?.stadium_id
                                                ? '1px solid #AFEA01'
                                                : '',
                                    }}
                                >
                                    {t('Active')}
                                    {item.stadium_id ===
                                    User?.currentStadium?.stadium_id ? (
                                        <CheckCircleIcon
                                            style={{ fill: '#AFEA01' }}
                                        />
                                    ) : (
                                        <RadioButtonUncheckedIcon />
                                    )}
                                </DefaultButton>
                            </Row>
                            <ImageContainer minHeight={200}>
                                <Image
                                    alt="image"
                                    width="100% "
                                    objectFit="cover"
                                    height="100%"
                                    src={item.cover?.url}
                                />
                            </ImageContainer>
                        </Box>
                        <Row alignItems="center" justifyContent="space-between">
                            <Typography color="secondary">Stadium</Typography>
                            <Tag tag={item?.status}>{item?.status}</Tag>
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
                                {item?.name || '-'}
                            </Typography>
                        </Row>
                        <Row alignItems="center" gap={1}>
                            <Typography color="grey" variant="body2">
                                {moment(item?.opening_time).format('HH:mm') ===
                                    '00:00' &&
                                moment(item?.closing_time).format('HH:mm') ===
                                    '00:00'
                                    ? t('Open24H')
                                    : `${t('openFromTo')} ${moment(item?.opening_time).format('HH:mm')} - ${moment(item?.closing_time).format('HH:mm')}`}
                            </Typography>
                        </Row>
                    </Card>
                ))}
            </Box>
        </Column>
    );
};

export default Stadiums;
