import { useState } from 'react';

import { useForm } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import CancelIcon from '@mui/icons-material/Cancel';
import { Paper } from '@mui/material';
import { ClearIcon } from '@mui/x-date-pickers';

import {
    BackButton,
    Button,
    DateTimePicker,
    Form,
    Input,
    Label,
    ModalConfirmation,
    Row,
    Select,
    Table,
} from '@/components';
import { ColumnConfig } from '@/components/Commons/Table/types';
import { Svgs } from '@/constants';
import {
    AcademyInvoiceQuery,
    PaymentMethodEnum,
    useAcademyInvoiceQuery,
    useAddPaymentAcademyInvoiceMutation,
    useCancelStadiumTransactionMutation,
    useDeleteStadiumTransactionMutation,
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

export const Invoice = () => {
    const { t } = useTranslation('Invoices');
    const [modalOpen, setModalOpen] = useState(false);
    const [transactionToEdit, setTransactionToEdit] = useState<
        AcademyInvoiceQuery['academyInvoice']['transactions']['data'][0] | null
    >(null);
    const [transactionToDelete, setTransactionToDelete] = useState<
        AcademyInvoiceQuery['academyInvoice']['transactions']['data'][0] | null
    >(null);
    const { page = 1, limit = 10, query } = useQueryParams();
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

    const [addPayment, { loading }] = useAddPaymentAcademyInvoiceMutation();
    const [updateTransaction, { loading: loadingUpdate }] =
        useUpdateStadiumTransactionMutation();
    const [deleteTransaction, { loading: loadingDelete }] =
        useDeleteStadiumTransactionMutation();
    const [cancelTransaction] = useCancelStadiumTransactionMutation();
    const {
        data,
        loading: loadingData,
        refetch,
    } = useAcademyInvoiceQuery({
        variables: {
            uniqueInput: { id: id ?? '' },
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            stadiumTransactionFindOptionsInput: {
                searchOption: query && {
                    fields: ['action', 'status'],
                    value: query,
                },
            },
        },
    });

    const onAddOrUpdateTransaction = async (data: {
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
                    addPaymentInput: {
                        paid_amount: parseFloat(data.amount_to_pay),
                        model_id: id ?? '',
                        payment_method: data.payment_method,
                        issued_at: data.issued_at,
                    },
                },
                onCompleted: () => {
                    methods.reset();
                    toast.success(t('SuccessMessage'));
                    refetch();
                },
                onError: (error) => {
                    methods.reset();
                    getErrorMessage(error);
                },
            });
        }
    };

    const onEditTransaction = (
        transaction: AcademyInvoiceQuery['academyInvoice']['transactions']['data'][0],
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
                    setTransactionToDelete(null);
                    toast.success(t('TransactionDeletedSuccessfully'));
                    setModalOpen(false);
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
        transaction: AcademyInvoiceQuery['academyInvoice']['transactions']['data'][0],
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

    type TransactionType =
        AcademyInvoiceQuery['academyInvoice']['transactions']['data'][0];

    const columns: ColumnConfig<TransactionType>[] = [
        {
            type: 'text',
            header: t('Amount'),
            field: 'amount',
            format: (value: number) => value || '-',
        },
        {
            type: 'text',
            header: t('PaymentMethod'),
            field: 'payment_method',
            format: (value: string) => t(value) || '-',
        },
        {
            type: 'text',
            header: t('DateTime'),
            field: 'issued_at',
            format: (value: string) =>
                moment(value).format('YYYY-MM-DD HH:mm') || '-',
        },
        {
            type: 'status',
            header: t('Status'),
            field: 'status',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (row: string) => t(row || ''),
            getColor: (value: string) => getStatusColor(value),
            getTextColor: (value: string) => getTextStatusColor(value),
            variant: 'filled',
            getBorderRadius: () => 16,
            minWidth: 100,
        },
        {
            type: 'actions',
            header: t('Actions'),
            headerAlign: 'end',
            cellAlign: 'end',
            getActions: (row: TransactionType) => [
                {
                    icon:
                        row.stadium_transaction_id ===
                        transactionToEdit?.stadium_transaction_id ? (
                            <ClearIcon />
                        ) : (
                            <Svgs.Edit />
                        ),
                    onClick: () => {
                        if (
                            row.stadium_transaction_id ===
                            transactionToEdit?.stadium_transaction_id
                        ) {
                            setTransactionToEdit(null);
                            methods.reset({
                                amount_to_pay: '',
                                payment_method: 'CASH',
                                issued_at: new Date(),
                            });
                        } else {
                            onEditTransaction(row);
                        }
                    },
                },
                {
                    icon: <CancelIcon />,
                    onClick: () => handleCancelTransaction(row),
                    hide: (row: TransactionType) => row.status === 'CANCELED',
                },
                {
                    icon: <Svgs.Trash />,
                    onClick: () => {
                        setTransactionToDelete(row);
                        setModalOpen(true);
                    },
                },
            ],
        },
    ];

    return (
        <Form
            methods={methods}
            onSubmit={onAddOrUpdateTransaction}
            Column
            gap={2}
        >
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
            </Row>
            {/* Invoice Details */}
            <Paper
                sx={{
                    display: 'grid',
                    gridTemplateColumns:
                        'repeat( auto-fit, minmax(400px, 1fr) )',
                    gap: 2,
                }}
            >
                <Label Title={t('Participant')}>
                    {formatNames(
                        data?.academyInvoice.academy_participant?.name,
                        data?.academyInvoice.academy_participant?.last_name,
                    )}
                </Label>
                <Label Title={t('Parent')}>
                    {formatNames(
                        data?.academyInvoice.academy_guardian?.first_name,
                        data?.academyInvoice.academy_guardian?.last_name,
                    )}
                </Label>
                <Label Title={t('AmountDue')}>
                    {data?.academyInvoice.amount_to_pay}
                </Label>
                <Label Title={t('AmountPaid')}>
                    {data?.academyInvoice.paid_amount}
                </Label>
                <Label Title={t('Month')}>{data?.academyInvoice.month}</Label>
                <Label Title={t('Year')}>{data?.academyInvoice.year}</Label>
            </Paper>

            {/* Add/Edit Transaction */}
            <Paper>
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
                                transactionToEdit ? loadingUpdate : loading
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
            </Paper>

            {/* Transactions List */}
            <Table
                title={t('TransactionsList')}
                columns={columns}
                loading={loadingData}
                data={data?.academyInvoice?.transactions?.data || []}
                count={data?.academyInvoice.transactions.data.length || 0}
            />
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
                rightLoading={loadingDelete}
            />
        </Form>
    );
};
