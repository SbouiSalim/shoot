import { useState } from 'react';

import { useParams } from 'react-router-dom';

import { Box, Paper, Typography } from '@mui/material';

import { BackButton, Button, Column, Row } from '@/components';
import {
    useCancelStadiumEventGroupMutation,
    useGetStadiumEventGroupQuery,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import Events from './panels/events';
import Transactions from './panels/transactions';

import moment from 'moment';
import { toast } from 'sonner';

const perPage = 10;

const EventGroup = () => {
    const { id } = useParams();
    const { t } = useTranslation('EventGroup');
    const [page, setPage] = useState<number>(1);
    const [pageTransaction, setPageTransaction] = useState<number>(1);
    const [cancelEventGroup] = useCancelStadiumEventGroupMutation();

    const handleChangePage = (value: number) => {
        setPage(value);
    };

    const handleChangePageTransaction = (value: number) => {
        setPageTransaction(value);
    };

    const { data, loading, refetch } = useGetStadiumEventGroupQuery({
        variables: {
            uniqueInput: { id: id || '' },
            paginationInput: {
                limit: perPage,
                page: page,
            },
            transactionsPaginationInput2: {
                limit: perPage,
                page: pageTransaction,
            },
        },
        fetchPolicy: 'cache-and-network',
    });
    const handleCancelEventGroup = async () => {
        try {
            await cancelEventGroup({
                variables: { uniqueInput: { id: id || '' } },
                onCompleted: () => {
                    toast.success(t('EventGroupCanceledSuccessfully'));
                },
                onError: (error) => getErrorMessage(error),
            });
        } catch (error) {
            toast.error(t('FailedToCancelEventGroup'));
        }
    };

    return (
        <Column width={'100%'} gap={3}>
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
                {data?.stadiumEventGroup?.status === 'ACTIVE' && (
                    <Row justifyContent="end">
                        <Button onClick={handleCancelEventGroup}>
                            {t('CancelSubscription')}
                        </Button>
                    </Row>
                )}
            </Row>
            <Row>
                <Paper
                    sx={{
                        flex: 1,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <Typography variant="h5">
                        {t('EventGroupDetails')}
                    </Typography>
                    <Box
                        display="grid"
                        gridTemplateColumns="repeat(3, 1fr)"
                        gap={3}
                    >
                        <Row alignItems={'center'} gap={2}>
                            <Typography>{t('Title')} :</Typography>
                            {data?.stadiumEventGroup?.title}
                        </Row>
                        <Row alignItems={'center'} gap={2}>
                            <Typography>{t('PaidAmount')} :</Typography>
                            {data?.stadiumEventGroup?.paid_amount} TND
                        </Row>
                        <Row alignItems={'center'} gap={2}>
                            <Typography>{t('Remaining')} :</Typography>
                            {(data?.stadiumEventGroup?.amount_to_pay || 0) -
                                (data?.stadiumEventGroup?.paid_amount ||
                                    0)}{' '}
                            TND
                        </Row>
                        <Row alignItems={'center'} gap={2}>
                            <Typography>{t('ClientName')} :</Typography>
                            {data?.stadiumEventGroup?.client_optional_name}
                        </Row>
                        <Row alignItems={'center'} gap={2}>
                            <Typography>{t('PhoneNumber')} :</Typography>
                            {data?.stadiumEventGroup?.client_optional_phone}
                        </Row>
                        <Row alignItems={'center'} gap={2}>
                            <Typography>{t('CreatedAt')} :</Typography>
                            {moment(data?.stadiumEventGroup?.created_at).format(
                                'YYYY-MM-DD HH:mm',
                            )}
                        </Row>
                        <Row alignItems={'center'} gap={2}>
                            <Typography>{t('Count')} :</Typography>
                            {data?.stadiumEventGroup?.completed_events_count}
                        </Row>
                    </Box>
                </Paper>
            </Row>
            <Row gap={3} flexWrap={'wrap'}>
                <Paper
                    sx={{ flex: 1, p: 3, backgroundColor: 'background.paper' }}
                >
                    <Events
                        data={
                            data?.stadiumEventGroup?.stadium_events?.data || []
                        }
                        loading={loading}
                        page={page}
                        onChange={handleChangePage}
                        perPage={perPage}
                        count={
                            data?.stadiumEventGroup?.stadium_events?.pageInfo
                                .pageCount || 0
                        }
                    />
                </Paper>
                <Paper
                    sx={{ flex: 1, p: 3, backgroundColor: 'background.paper' }}
                >
                    <Transactions
                        refetch={refetch}
                        data={data?.stadiumEventGroup?.transactions?.data || []}
                        loading={loading}
                        page={pageTransaction}
                        onChange={handleChangePageTransaction}
                        perPage={perPage}
                        count={
                            data?.stadiumEventGroup?.transactions?.pageInfo
                                ?.pageCount || 0
                        }
                        remainingAmount={
                            (data?.stadiumEventGroup?.amount_to_pay || 0) -
                            (data?.stadiumEventGroup?.paid_amount || 0)
                        }
                    />
                </Paper>
            </Row>
        </Column>
    );
};

export default EventGroup;
