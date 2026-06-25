import { useState } from 'react';

import { SubmitHandler, useForm } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import { Box, Paper, Typography } from '@mui/material';

import { TransactionStatus } from './styles';

import { FormProps, itemProps } from './types';

import {
    Button,
    DataTable,
    DateTimePicker,
    Form,
    Input,
    Row,
    RowDataTable,
} from '@/components';
import {
    useAddManualPaymentToEventMutation,
    useMyStadiumEventQuery,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTheme, useTranslation } from '@/hooks';

import moment from 'moment';
import { toast } from 'sonner';

const perPage = 10;

export const Transaction = (props: { remainingAmount: number }) => {
    const { remainingAmount } = props;
    const [page, setPage] = useState(1);
    const { id } = useParams();
    const { t } = useTranslation('Transactions');
    const { theme } = useTheme();
    const [addPayment] = useAddManualPaymentToEventMutation();

    const methods = useForm<FormProps>({
        defaultValues: { amount_to_pay: undefined },
    });

    const { handleSubmit } = methods;

    const { data, loading, refetch } = useMyStadiumEventQuery({
        variables: { uniqueInput: { id: id || '' } },
        fetchPolicy: 'cache-and-network',
        onError: (error) => getErrorMessage(error),
    });
    const onAddPayment: SubmitHandler<FormProps> = async (formData) => {
        await addPayment({
            variables: {
                addPaymentStadiumEventInput: {
                    model_id: id || '',
                    paid_amount: parseFloat(formData.amount_to_pay.toString()),
                    payment_method: 'CASH',
                    issued_at: formData?.issued_at,
                },
            },
            onCompleted: () => {
                methods.reset();
                refetch();
                toast.success(t('TransactionAddedSuccessfully'));
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };

    const handleChange = (value: number) => {
        setPage(value);
    };

    const renderItem = ({ item }: { item: itemProps }) => (
        <RowDataTable
            key={item.stadium_transaction_id}
            fields={[
                { type: 'text', label: item.amount || '-' },
                { label: t(item.payment_method) || '-', type: 'text' },
                {
                    label:
                        moment(item.created_at).format('YYYY-MM-DD HH:mm') ||
                        '-',
                    type: 'text',
                },
                {
                    type: 'reactNode',
                    node: (
                        <Row justifyContent="start">
                            <TransactionStatus status={item.status}>
                                {t(item.status)}
                            </TransactionStatus>
                        </Row>
                    ),
                },
            ]}
        />
    );

    const columns = [
        { label: t('Amount'), type: 'text' },
        { label: t('PaymentMethod'), type: 'text' },
        { label: t('DateTime'), type: 'text' },
        { label: t('Status'), type: 'text' },
    ];

    return (
        <Paper>
            <Form methods={methods} onSubmit={handleSubmit(onAddPayment)}>
                {remainingAmount > 0 && (
                    <Box
                        display="flex"
                        flexDirection="row"
                        sx={{
                            [theme.breakpoints.down('sm')]: {
                                flexDirection: 'column',
                                display: 'flex',
                                alignItems: 'start',
                                maxWidth: '400px',
                            },
                        }}
                        justifyContent="space-between"
                        alignItems="center"
                        gap={1}
                    >
                        <Row gap={2}>
                            <Input
                                name="amount_to_pay"
                                label={t('AmountToPay')}
                                variant="filled"
                                type="number"
                                size="small"
                                sx={{ width: '50%' }}
                                inputProps={{ step: 'any' }}
                                min={1}
                                rules={{
                                    validate: (value: string) => {
                                        return (
                                            Number(value) <=
                                                Number(remainingAmount) ||
                                            'Amount exceeds remaining amount'
                                        );
                                    },
                                }}
                            />
                            <DateTimePicker
                                name="issued_at"
                                size="small"
                                label={t('issuedAt')}
                                sx={{ width: '50%' }}
                                variant="filled"
                            />
                        </Row>
                        <Button variant="contained" type="submit">
                            {t('AddTransaction')}
                        </Button>
                    </Box>
                )}
            </Form>
            <Typography variant="h5" fontWeight="bold" mt={4} mb={2}>
                {t('TransactionsList')}
            </Typography>
            <DataTable
                columns={columns}
                loading={loading}
                data={data?.myStadiumEvent?.transactions?.data || []}
                renderItem={renderItem}
                limit={perPage}
                pageCount={
                    data?.myStadiumEvent?.transactions?.pageInfo.pageCount || 0
                }
                onChangePage={handleChange}
                page={page}
                rowCount={data?.myStadiumEvent?.transactions?.data.length}
            />
        </Paper>
    );
};
