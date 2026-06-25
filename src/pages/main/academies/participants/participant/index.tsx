import { useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import EditRoundedIcon from '@mui/icons-material/EditRounded';
import InsertLinkRoundedIcon from '@mui/icons-material/InsertLinkRounded';
import PrintIcon from '@mui/icons-material/Print';
import { Box, Fab, IconButton, Paper, Typography } from '@mui/material';
import { ClearIcon } from '@mui/x-date-pickers';

import {
    BackButton,
    Button,
    Column,
    Container,
    Form,
    Image,
    Label,
    ModalConfirmation,
    Row,
    Search,
    Table,
} from '@/components';
import { Svgs } from '@/constants';
import {
    AcademyParticipantQuery,
    useAcademyParticipantQuery,
    useDeleteAcademyInvoiceMutation,
} from '@/graphql/types';
import {
    formatNames,
    getErrorMessage,
    getStatusColor,
    getTextStatusColor,
} from '@/helpers';
import { useQueryParams, useTheme, useTranslation } from '@/hooks';
import i18n from '@/utils/i18n';

import { FormInvoice } from '../../invoices/form';
import { FormInvoiceType } from '../../invoices/types';

import moment from 'moment';
import { toast } from 'sonner';

export const Participant = () => {
    const { id } = useParams();
    const { t } = useTranslation('Participants');
    const navigate = useNavigate();
    const { darkMode } = useTheme();

    const {
        page = 1,
        limit = 10,
        query,
        sortField,
        sortOrder = 'desc',
    } = useQueryParams();

    const [selectedInvoice, setSelectedInvoice] = useState<
        | null
        | NonNullable<
              AcademyParticipantQuery['academyParticipant']
          >['invoices']['data'][0]
    >(null);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [invoiceId, setInvoiceId] = useState<string>('');
    const [visibility, setVisibility] = useState<'create' | 'edit' | false>(
        false,
    );

    const methods = useForm<{ search: string }>({
        defaultValues: { search: '' },
    });

    const invoiceMethods = useForm<FormInvoiceType>({
        defaultValues: {
            amount_to_pay: 0,
            is_delivered: false,
            month: 0,
            payment_status: 'PENDING',
            to_pay_before: new Date(),
            type: 'ACADEMY_REGISTRATION_FEE_INVOICE',
            year: new Date().getFullYear(),
        },
    });

    const { data, loading, refetch } = useAcademyParticipantQuery({
        variables: {
            uniqueInput: {
                id: id ?? '',
            },
            paginationInput: {
                page: Number(page),
                limit: Number(limit),
            },
            academyInvoiceFindOptionsInput: {
                searchOption: query && {
                    fields: ['academy_invoice_id'],
                    value: query,
                },
                sortOption: sortField && {
                    field: sortField,
                    order: sortOrder,
                },
            },
        },
    });
    const [deleteAcademyInvoice] = useDeleteAcademyInvoiceMutation();

    const onAdd = () => {
        setSelectedInvoice(null);
        setVisibility((prev) => (prev === 'create' ? false : 'create'));
        invoiceMethods.reset({
            amount_to_pay: 0,
            is_delivered: false,
            month: 0,
            payment_status: 'PENDING',
            to_pay_before: new Date(),
            type: 'ACADEMY_REGISTRATION_FEE_INVOICE',
            year: new Date().getFullYear(),
        });
    };

    const onEdit = (
        invoice: NonNullable<
            AcademyParticipantQuery['academyParticipant']
        >['invoices']['data'][0],
    ) => {
        if (
            visibility === 'edit' &&
            selectedInvoice?.academy_invoice_id === invoice?.academy_invoice_id
        ) {
            setSelectedInvoice(null);
            setVisibility(false);
            invoiceMethods.reset();
        } else {
            invoiceMethods.reset({
                amount_to_pay: invoice?.amount_to_pay,
                is_delivered: invoice?.is_delivered || false,
                month: invoice?.month || 0,
                payment_status: invoice?.payment_status || 'PENDING',
                to_pay_before: invoice?.to_pay_before || new Date(),
                year: invoice?.year || new Date().getFullYear(),
                type: invoice?.type || 'REGULAR',
            });
            setVisibility('edit');
            setSelectedInvoice(invoice);
        }
    };

    const onClose = () => {
        setVisibility(false);
        setSelectedInvoice(null);
        invoiceMethods.reset({
            amount_to_pay: 0,
            is_delivered: false,
            month: 0,
            payment_status: 'PENDING',
            to_pay_before: new Date(),
            type: 'ACADEMY_REGISTRATION_FEE_INVOICE',
            year: new Date().getFullYear(),
        });
    };

    const confirmDeleteInvoice = (invoiceId: string) => {
        setInvoiceId(invoiceId);
        setDeleteModalOpen(true);
    };

    const handleDeleteInvoice = () => {
        if (invoiceId) {
            deleteAcademyInvoice({
                variables: {
                    uniqueInput: {
                        id: invoiceId,
                    },
                },
                onCompleted: () => {
                    toast.success(t('ParticipantDeletedSuccessfully'));
                    setDeleteModalOpen(false);
                    refetch();
                    setInvoiceId('');
                },
                onError: (error) => getErrorMessage(error),
            });
        }
    };

    return (
        <Column gap={3}>
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
            </Row>
            <Row>
                <Paper
                    sx={{
                        flex: 1,
                        p: 3,
                        backgroundColor: 'background.paper',
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <Typography variant="h6">
                        {t('ParticipantDetails')}
                    </Typography>
                    <Row gap={3}>
                        <Image
                            src={data?.academyParticipant?.image?.url}
                            width={80}
                            alt="image"
                        />
                        <Column gap={2}>
                            <Label
                                Title={t('SpecialPrice')}
                                hide={
                                    !data?.academyParticipant?.special_price ||
                                    data?.academyParticipant
                                        ?.special_price_type === 'DISABLED'
                                }
                            >
                                {data?.academyParticipant?.special_price}
                                {data?.academyParticipant
                                    ?.special_price_type === 'PERCENTAGE'
                                    ? '%'
                                    : 'TND'}
                            </Label>
                            <Label Title={t('ParticipantName')}>
                                {formatNames(
                                    data?.academyParticipant?.name,
                                    data?.academyParticipant?.last_name,
                                )}
                            </Label>
                            <Label Title={t('ParentName')}>
                                {formatNames(
                                    data?.academyParticipant?.academy_guardian
                                        ?.first_name,
                                    data?.academyParticipant?.academy_guardian
                                        ?.last_name,
                                )}
                                <IconButton
                                    sx={{ p: '5px' }}
                                    onClick={() =>
                                        navigate(
                                            `/academies/parents/${data?.academyParticipant?.academy_guardian?.academy_guardian_id}`,
                                        )
                                    }
                                >
                                    <InsertLinkRoundedIcon />
                                </IconButton>
                            </Label>
                        </Column>
                    </Row>
                </Paper>
            </Row>
            <Paper>
                <Column gap={2}>
                    <Typography variant="h6">{t('InvoiceList')}</Typography>
                    <Form
                        Row
                        gap={1}
                        width="100%"
                        alignItems="center"
                        justifyContent="space-between"
                        methods={methods}
                    >
                        <Column flex={5}>
                            <Search />
                        </Column>
                        <Button onClick={onAdd}>
                            {visibility === 'create'
                                ? t('Close')
                                : t('CreateInvoice')}
                        </Button>
                    </Form>
                    <Container
                        visibilityLeft={!!visibility}
                        flexLeft={5}
                        flexRight={4}
                    >
                        <Box
                            onClick={(e: React.MouseEvent<HTMLElement>) => {
                                const target = e.target as HTMLElement;
                                if (!target.closest('.MuiIconButton-root')) {
                                    const row = (
                                        e.currentTarget as HTMLElement
                                    ).closest('[data-row-id]');
                                    if (row) {
                                        const id =
                                            row.getAttribute('data-row-id');
                                        if (id)
                                            navigate(
                                                `/academies/invoices/${id}`,
                                            );
                                    }
                                }
                            }}
                            sx={{ cursor: 'pointer' }}
                        >
                            <Table
                                data={
                                    data?.academyParticipant?.invoices?.data ||
                                    []
                                }
                                count={
                                    data?.academyParticipant?.invoices?.pageInfo
                                        ?.totalCount || 0
                                }
                                loading={loading}
                                onRowClick={(row) => {
                                    navigate(
                                        `/academies/invoices/${row?.academy_invoice_id}`,
                                    );
                                }}
                                columns={[
                                    {
                                        type: 'text',
                                        header: t('AmountDue'),
                                        field: 'amount_to_pay',
                                        format: (value) => value || '-',
                                    },
                                    {
                                        type: 'text',
                                        header: t('AmountPaid'),
                                        field: 'paid_amount',
                                        format: (value) => value || '-',
                                    },
                                    {
                                        type: 'text',
                                        header: t('RemainingAmount'),
                                        format: (row) =>
                                            row.amount_to_pay -
                                                row.paid_amount || '-',
                                    },
                                    {
                                        type: 'text',
                                        header: t('Month'),
                                        format: (row) => row?.month || '-',
                                    },
                                    {
                                        type: 'text',
                                        header: t('Year'),
                                        format: (row) => row?.year || '-',
                                    },
                                    {
                                        type: 'text',
                                        header: t('Type'),
                                        field: 'type',
                                        format: (value) => t(value) || '-',
                                    },
                                    {
                                        type: 'status',
                                        header: t('Status'),
                                        field: 'payment_status',
                                        headerAlign: 'center',
                                        cellAlign: 'center',
                                        format: (value) => t(value),
                                        getColor: (value) =>
                                            getStatusColor(value),
                                        getTextColor: (value) =>
                                            getTextStatusColor(value),
                                        getBorderRadius: () => 16,
                                        minWidth: 100,
                                    },
                                    {
                                        type: 'text',
                                        header: t('Date'),
                                        field: 'created_at',
                                        format: (value) =>
                                            moment(value).format(
                                                'YYYY-MM-DD HH:mm',
                                            ),
                                    },
                                    {
                                        type: 'actions',
                                        header: t('Actions'),
                                        field: 'academy_invoice_id',
                                        headerAlign: 'end',
                                        cellAlign: 'end',
                                        getActions: (row) => [
                                            {
                                                icon:
                                                    row.academy_invoice_id ===
                                                        selectedInvoice?.academy_invoice_id &&
                                                    visibility === 'edit' ? (
                                                        <ClearIcon />
                                                    ) : (
                                                        <Svgs.Edit
                                                            fill={
                                                                darkMode
                                                                    ? '#F2F2F2'
                                                                    : 'black'
                                                            }
                                                        />
                                                    ),
                                                onClick: () => onEdit(row),
                                                tooltip: t('Edit'),
                                            },
                                            {
                                                icon: <Svgs.Trash />,
                                                onClick: () =>
                                                    confirmDeleteInvoice(
                                                        row.academy_invoice_id,
                                                    ),
                                                tooltip: t('Delete'),
                                            },

                                            {
                                                icon: <PrintIcon />,
                                                tooltip: t('Print'),
                                                onClick: async () => {
                                                    const token =
                                                        localStorage.getItem(
                                                            'Access_Token',
                                                        );

                                                    if (
                                                        row?.receipt_link &&
                                                        token
                                                    ) {
                                                        try {
                                                            window.open(
                                                                `${row?.receipt_link}?token=${token}&lang=${i18n.language}`,
                                                                '_blank',
                                                            );
                                                        } catch (error) {
                                                            console.error(
                                                                'Error fetching receipt:',
                                                                error,
                                                            );
                                                        }
                                                    }
                                                },
                                            },
                                        ],
                                    },
                                ]}
                            />
                        </Box>
                        <Form methods={invoiceMethods}>
                            <FormInvoice
                                Visibility={visibility}
                                handleClose={onClose}
                                invoice={selectedInvoice}
                                refetch={refetch}
                            />
                        </Form>
                    </Container>
                </Column>
            </Paper>
            <Fab
                color="secondary"
                aria-label="edit"
                onClick={() => navigate(`/academies/participants/edit/${id}`)}
                sx={{
                    position: 'fixed',
                    bottom: 16,
                    right: 16,
                }}
            >
                <EditRoundedIcon />
            </Fab>
            <ModalConfirmation
                title={t('DeleteInvoice')}
                message={t('AreYouSureToDeleteInvoice')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteInvoice}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
            />
        </Column>
    );
};
