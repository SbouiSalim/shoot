import { useForm } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import { Typography } from '@mui/material';

import { TransactionItemProps, TransactionsProps } from './types';

import {
    Button,
    Column,
    DataTable,
    DateTimePicker,
    Form,
    Input,
    Row,
    RowDataTable,
    Select,
} from '@/components';
import {
    PaymentMethodEnum,
    useAddPaymentEventGroupMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { StadiumTranspactionStatus } from '../styles';

import moment from 'moment';
import { toast } from 'sonner';

const Transactions = ({
    data,
    loading,
    refetch,
    page,
    onChange,
    perPage,
    count,
    remainingAmount,
}: TransactionsProps) => {
    const { t } = useTranslation('Transactions');
    const { id } = useParams();
    const columns = [
        // { id: 'stadium_event_id', label: t('ID') },
        { id: 'amount', label: t('Amount') },
        { id: 'payment_method', label: t('PaymentMethod') },
        { id: 'status', label: t('Status') },
        { id: 'created_at', label: t('DateTime') },
    ];
    const methods = useForm({
        defaultValues: {
            Amount: '',
        },
    });

    const [addPayment, { loading: addPaymentLoading }] =
        useAddPaymentEventGroupMutation();
    const renderItem = ({ item }: { item: TransactionItemProps }) => (
        <RowDataTable
            key={item.stadium_transaction_id}
            fields={[
                // { label: item.stadium_transaction_id, type: 'text' },
                {
                    type: 'text',
                    label: item.amount ? +item.amount + ' TND' : '-',
                },
                { type: 'text', label: t(item.payment_method) || '-' },
                {
                    type: 'reactNode',
                    node: (
                        <Row justifyContent="start">
                            <StadiumTranspactionStatus status={item?.status}>
                                {t(item?.status)}
                            </StadiumTranspactionStatus>
                        </Row>
                    ),
                },
                {
                    type: 'text',
                    label:
                        moment(item?.issued_at).format('YYYY-MM-DD HH:mm') ||
                        '-',
                },
            ]}
        />
    );

    const onSubmit = (data: {
        Amount: string;
        issued_at: Date;
        payment_method: PaymentMethodEnum;
    }) => {
        addPayment({
            variables: {
                addPaymentStadiumEventGroupInput: {
                    model_id: id || '',
                    paid_amount: +data.Amount,
                    payment_method: data?.payment_method,
                    issued_at: data?.issued_at,
                },
            },
            onCompleted: () => {
                toast.success(t('TransactionAddedSuccessfully'));
                refetch();
                methods.reset();
            },
            onError: (error) => getErrorMessage(error),
        });
    };

    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <Column gap={1}>
                <Typography>{t('TransactionsList')}</Typography>
                {remainingAmount > 0 && (
                    <Column gap={1}>
                        <Row alignItems="center" gap={1}>
                            <Select
                                size="small"
                                name="payment_method"
                                label={t('PaymentMethod')}
                                required
                                data={['CASH', 'CHECK', 'ONLINE']}
                                getOptionLabel={(x) => t(x)}
                                getOptionValue={(x) => x}
                                variant="filled"
                            />
                            <Input
                                name="Amount"
                                label={t('Amount')}
                                variant="filled"
                                size="small"
                                type="number"
                                noHelperTextSpace
                                min={1}
                                rules={{
                                    validate: (value: string) => {
                                        return (
                                            Number(value) <=
                                                Number(remainingAmount) ||
                                            t('Amount exceeds remaining amount')
                                        );
                                    },
                                }}
                            />
                            <DateTimePicker
                                name="issued_at"
                                size="small"
                                label={t('issuedAt')}
                                variant="filled"
                            />
                        </Row>
                        <Row sx={{ flexGrow: 1 }} />
                        <Row justifyContent="flex-end">
                            <Button
                                size="small"
                                type="submit"
                                loading={addPaymentLoading}
                                variant="outlined"
                            >
                                {t('AddTransaction')}
                            </Button>
                        </Row>
                    </Column>
                )}
                <DataTable
                    columns={columns}
                    loading={loading}
                    data={data}
                    renderItem={renderItem}
                    limit={perPage}
                    pageCount={count}
                    page={page}
                    onChangePage={onChange}
                />
            </Column>
        </Form>
    );
};

export default Transactions;
