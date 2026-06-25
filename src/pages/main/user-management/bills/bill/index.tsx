import { useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import CancelIcon from '@mui/icons-material/Cancel';
import InsertLinkRoundedIcon from '@mui/icons-material/InsertLinkRounded';
import { IconButton, Paper } from '@mui/material';
import { ClearIcon } from '@mui/x-date-pickers';

import {
    BackButton,
    Button,
    Column,
    DateTimePicker,
    Form,
    Input,
    Label,
    ModalConfirmation,
    Row,
    Select,
    Table,
} from '@/components';
import { Svgs } from '@/constants';
import {
    GetBillQuery,
    PaymentMethodEnum,
    useAddPaymentStadiumEmploymentMutation,
    useCancelStadiumTransactionMutation,
    useDeleteStadiumTransactionMutation,
    useGetBillQuery,
    useUpdateStadiumTransactionMutation,
} from '@/graphql/types';
import {
    formatNames,
    getErrorMessage,
    getStatusColor,
    getTextStatusColor,
} from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';

import moment from 'moment';
import { toast } from 'sonner';

export const Bill = () => {
    const { t } = useTranslation('Bills');
    const { page = 1, limit = 10 } = useQueryParams();
    const [modalOpen, setModalOpen] = useState(false);
    const [transactionToEdit, setTransactionToEdit] = useState<
        GetBillQuery['stadiumBill']['transactions']['data'][0] | null
    >(null);
    const [transactionToDelete, setTransactionToDelete] = useState<
        GetBillQuery['stadiumBill']['transactions']['data'][0] | null
    >(null);
    const [cancelTransaction] = useCancelStadiumTransactionMutation();

    const navigate = useNavigate();

    const methods = useForm<{
        amount_to_pay: string;
        payment_method: PaymentMethodEnum | '';
        issued_at: Date;
    }>({
        defaultValues: {
            amount_to_pay: '',
            payment_method: 'CASH',
            issued_at: new Date(),
        },
    });

    const { id } = useParams();

    const [addPayment, { loading }] = useAddPaymentStadiumEmploymentMutation();
    const [updateTransaction, { loading: updateLoading }] =
        useUpdateStadiumTransactionMutation();
    const [deleteTransaction, { loading: deleteLoading }] =
        useDeleteStadiumTransactionMutation();

    const { data, refetch } = useGetBillQuery({
        variables: {
            uniqueInput: { id: id ?? '' },
            transactionsPaginationInput: {
                page: page,
                limit: limit,
            },
        },
    });

    const onAddOrUpdatePayment = async (data: {
        amount_to_pay: string;
        payment_method: PaymentMethodEnum;
        issued_at: Date;
    }) => {
        if (transactionToEdit) {
            await updateTransaction({
                variables: {
                    updateStadiumTransactionInput: {
                        stadium_transaction_id:
                            transactionToEdit.stadium_transaction_id,
                        paid_amount: parseFloat(data.amount_to_pay),
                        payment_method: data.payment_method,
                        issued_at: data.issued_at,
                    },
                },
                onCompleted: () => {
                    toast.success(t('TransactionUpdatedSuccessfully'));
                    refetch();
                    methods.reset();
                    setTransactionToEdit(null);
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        } else {
            await addPayment({
                variables: {
                    addPaymentStadiumEmploymentInput: {
                        paid_amount: parseFloat(data.amount_to_pay),
                        model_id: id ?? '',
                        payment_method: data.payment_method,
                        issued_at: data.issued_at,
                    },
                },
                onCompleted: () => {
                    methods.reset();
                    toast.success(t('TransactionAddedSuccessfully'));
                    refetch();
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        }
    };

    const onEditTransaction = (
        transaction: GetBillQuery['stadiumBill']['transactions']['data'][0],
    ) => {
        methods.reset({
            amount_to_pay: transaction.amount?.toString() || '',
            payment_method: transaction.payment_method || 'CASH',
            issued_at: new Date(transaction.issued_at),
        });
        setTransactionToEdit(transaction);
    };
    const handleDeleteTransaction = () => {
        if (transactionToDelete) {
            deleteTransaction({
                variables: {
                    uniqueInput: {
                        id: transactionToDelete.stadium_transaction_id,
                    },
                },
                onCompleted: () => {
                    toast.success(t('TransactionDeletedSuccessfully'));
                    setModalOpen(false);
                    setTransactionToDelete(null);
                    refetch();
                },
                onError: (error) => {
                    setModalOpen(false);
                    getErrorMessage(error);
                },
            });
        }
    };
    const handleCancelTransaction = (
        transaction: GetBillQuery['stadiumBill']['transactions']['data'][0],
    ) => {
        cancelTransaction({
            variables: {
                uniqueInput: {
                    id: transaction.stadium_transaction_id,
                },
            },
            onCompleted: () => {
                toast.success(t('TransactionCanceledSuccessfully'));
                refetch();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };

    return (
        <Column gap={2}>
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
            </Row>
            <Paper
                sx={{
                    display: 'grid',
                    gridTemplateColumns:
                        'repeat( auto-fit, minmax(400px, 1fr) )',
                    gap: 2,
                }}
            >
                <Label Title={t('Employee')}>
                    {formatNames(
                        data?.stadiumBill.employee?.optional_name,
                        data?.stadiumBill.employee?.optional_last_name,
                    )}
                    <IconButton
                        sx={{ p: '5px' }}
                        onClick={() =>
                            navigate(
                                `/management/employees/${data?.stadiumBill.employee?.stadium_employment_id}`,
                            )
                        }
                    >
                        <InsertLinkRoundedIcon />
                    </IconButton>
                </Label>
                <Label Title={t('AmountDue')}>
                    {data?.stadiumBill.amount_to_pay}
                </Label>
                <Label Title={t('AmountPaid')}>
                    {data?.stadiumBill.paid_amount}
                </Label>
                <Label Title={t('Date')}>
                    {moment(data?.stadiumBill.to_pay_before).format(
                        'DD/MM/yyyy',
                    )}
                </Label>
                <Label Title={t('CreatedAt')}>
                    {moment(data?.stadiumBill.created_at).format('DD/MM/yyyy')}
                </Label>
            </Paper>
            <Form methods={methods} onSubmit={onAddOrUpdatePayment} Paper>
                <Row alignItems="start" gap={2}>
                    <Row flex={1}>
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
                    </Row>
                    <Row flex={5} gap={2} justifyContent="space-between">
                        <Row gap={2}>
                            <Input
                                name="amount_to_pay"
                                label={t('AmountToPay')}
                                variant="filled"
                                required
                                type="number"
                                sx={{ width: '50%' }}
                                min={1}
                                size="small"
                            />
                            <DateTimePicker
                                name="issued_at"
                                size="small"
                                label={t('issuedAt')}
                                sx={{ width: '50%' }}
                                variant="filled"
                            />
                        </Row>
                        <Button
                            loading={
                                transactionToEdit ? updateLoading : loading
                            }
                            variant="contained"
                            sx={{ height: '50px' }}
                            type="submit"
                        >
                            {transactionToEdit
                                ? t('EditTransaction')
                                : t('AddTransaction')}
                        </Button>
                    </Row>
                </Row>
            </Form>

            <Column>
                <Table
                    data={data?.stadiumBill.transactions?.data || []}
                    count={
                        data?.stadiumBill?.transactions?.pageInfo?.totalCount ||
                        0
                    }
                    loading={loading}
                    onRowClick={(row) => {
                        navigate(
                            `/academies/invoices/${row?.stadium_transaction_id}`,
                        );
                    }}
                    columns={[
                        {
                            type: 'text',
                            header: t('Amount'),
                            field: 'amount',
                            format: (value) => value || '-',
                        },
                        {
                            type: 'text',
                            header: t('PaymentMethod'),
                            field: 'payment_method',
                            format: (value) => t(value) || '-',
                        },
                        {
                            type: 'text',
                            header: t('DateTime'),
                            field: 'issued_at',
                            format: (value) =>
                                moment(value).format('YYYY-MM-DD HH:mm') || '-',
                        },
                        {
                            type: 'status',
                            header: t('Status'),
                            field: 'status',
                            format: (value) => t(value),
                            getColor: (value) => getStatusColor(value),
                            getTextColor: (value) => getTextStatusColor(value),
                            getBorderRadius: () => 16,
                            headerAlign: 'center',
                            cellAlign: 'center',
                        },
                        {
                            type: 'node',
                            header: t('Actions'),
                            render: (item) => (
                                <Row>
                                    <IconButton
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (
                                                item.stadium_transaction_id ===
                                                transactionToEdit?.stadium_transaction_id
                                            ) {
                                                setTransactionToEdit(null);
                                                methods.reset({
                                                    amount_to_pay: '',
                                                    payment_method: 'CASH',
                                                    issued_at: new Date(),
                                                });
                                            } else {
                                                onEditTransaction(item);
                                            }
                                        }}
                                    >
                                        {item.stadium_transaction_id ===
                                        transactionToEdit?.stadium_transaction_id ? (
                                            <ClearIcon />
                                        ) : (
                                            <Svgs.Edit />
                                        )}
                                    </IconButton>
                                    {item.status !== 'CANCELED' && (
                                        <IconButton
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleCancelTransaction(item);
                                            }}
                                        >
                                            <CancelIcon />
                                        </IconButton>
                                    )}
                                    <IconButton
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setTransactionToDelete(item);
                                            setModalOpen(true);
                                        }}
                                    >
                                        <Svgs.Trash />
                                    </IconButton>
                                </Row>
                            ),
                        },
                    ]}
                    title={t('TransactionsList')}
                />
            </Column>
            <ModalConfirmation
                title={t('DeleteTransaction')}
                message={t('AreYouSureToDeleteTransaction')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setModalOpen(false)}
                onClickRight={handleDeleteTransaction}
                handleClose={() => setModalOpen(false)}
                open={modalOpen}
                isDelete={true}
                rightLoading={deleteLoading}
            />
        </Column>
    );
};
