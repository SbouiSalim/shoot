import { useEffect, useMemo } from 'react';

import { Close as CloseIcon } from '@mui/icons-material';
import {
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Typography,
} from '@mui/material';

import { UnpaidInvoice, UnpaidInvoicesModalProps } from './types';

import { Column, Row, Table } from '@/components';
import {
    FilterAcademyInvoiceInput,
    useAcademyInvoicesQuery,
} from '@/graphql/types';
import { formatNames } from '@/helpers';
import { useQueryParams, useQueryUpdate, useTranslation } from '@/hooks';

import moment from 'moment';

export const UnpaidInvoicesModal = ({
    open,
    onClose,
    timeRange,
}: UnpaidInvoicesModalProps) => {
    const { t } = useTranslation('Statistic');
    const queryParams = useQueryParams();
    const updateQuery = useQueryUpdate();

    // Get pagination params (using default 'page' and 'limit' since modal is isolated)
    const page = Number(queryParams['page'] || 1);
    const limit = Number(queryParams['limit'] || 5);

    // Initialize default limit to 5 when modal opens
    useEffect(() => {
        if (open && !queryParams['limit']) {
            updateQuery({
                limit: 5,
                page: 1,
            });
        }
    }, [open, queryParams, updateQuery]);

    // Calculate filter options and date filters based on timeRange
    const { filterOptions, after_year, after_month } = useMemo(() => {
        const filters: FilterAcademyInvoiceInput[] = [
            {
                field: 'payment_status',
                values: ['PENDING'],
            },
        ];

        const currentYear = moment().year();

        let after_year: number;
        let after_month: number;

        switch (timeRange) {
            case 'DAY':
            case 'WEEK':
                // Current month only
                after_year = currentYear;
                after_month = moment().month() + 1;
                break;
            case 'MONTH':
                // Previous month onwards
                const previousMonthDate = moment().subtract(1, 'month');
                after_year = previousMonthDate.year();
                after_month = previousMonthDate.month() + 1;
                break;
            case 'YEAR':
                const elevenMonthsAgo = moment().subtract(11, 'months');
                after_year = elevenMonthsAgo.year();
                after_month = elevenMonthsAgo.month() + 1;
                break;
            default:
                after_year = currentYear;
                after_month = 1;
        }

        return { filterOptions: filters, after_year, after_month };
    }, [timeRange]);

    // Fetch unpaid invoices with status and month/year filters
    const { data, loading } = useAcademyInvoicesQuery({
        fetchPolicy: 'network-only',
        skip: !open,
        variables: {
            paginationInput: {
                limit,
                page,
            },
            academyInvoiceFindOptionsInput: {
                filterOptions: filterOptions,
                after_year,
                after_month,
            },
        },
    });

    // Transform data to match UnpaidInvoice interface
    const invoices = useMemo<UnpaidInvoice[]>(() => {
        if (!data?.academyInvoices?.data) return [];

        return data.academyInvoices.data.map((invoice) => ({
            id: invoice.academy_invoice_id || '',
            academy_invoice_id: invoice.academy_invoice_id,
            participantName: invoice.academy_participant?.name || '',
            parentName: formatNames(
                invoice.academy_participant?.academy_guardian?.first_name,
                invoice.academy_participant?.academy_guardian?.last_name,
            ),
            parentPhone:
                invoice.academy_participant?.academy_guardian?.phone || '',
            amount: invoice.amount_to_pay || 0,
            currency: 'TND',
            month: invoice.month || 1,
            year: invoice.year || new Date().getFullYear(),
            createdAt: new Date(invoice.created_at || new Date()),
            type: invoice.type,
        }));
    }, [data]);

    const count = data?.academyInvoices?.pageInfo?.totalCount || 0;

    const formatCurrency = (amount: number, currency = 'TND') => {
        return new Intl.NumberFormat('fr-TN', {
            style: 'currency',
            currency: currency,
        }).format(amount);
    };

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('fr-TN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(new Date(date));
    };

    const getMonthName = (month: number) => {
        const months = [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
        ];
        return t(months[month - 1]);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="lg"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 2,
                    minHeight: '70vh',
                },
            }}
        >
            <DialogTitle>
                <Row justifyContent="space-between" alignItems="center">
                    <Typography variant="h5" fontWeight={600}>
                        {t('UnpaidInvoices')}
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Row>
            </DialogTitle>

            <DialogContent>
                <Table
                    data={invoices}
                    count={count}
                    loading={loading}
                    columns={[
                        {
                            type: 'text',
                            header: t('Participant'),
                            field: 'participantName',
                            sortable: true,
                        },
                        {
                            type: 'node',
                            header: t('Contact'),
                            render: (row) => (
                                <Column gap={0.5}>
                                    {row.parentName && (
                                        <Typography variant="body2">
                                            {row.parentName}
                                        </Typography>
                                    )}
                                    {row.parentPhone && (
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            {row.parentPhone}
                                        </Typography>
                                    )}
                                </Column>
                            ),
                        },
                        {
                            type: 'text',
                            header: t('Type'),
                            field: 'type',
                            sortable: true,
                            format: (value) => (value ? t(value) : '-'),
                        },
                        {
                            type: 'text',
                            header: t('Amount'),
                            field: 'amount',
                            sortable: true,
                            cellAlign: 'end',
                            headerAlign: 'end',
                            format: (value) => formatCurrency(value),
                        },
                        {
                            type: 'text',
                            header: t('Month'),
                            headerAlign: 'center',
                            cellAlign: 'center',
                            format: (row) =>
                                `${getMonthName(row.month)} ${row.year}`,
                        },
                        {
                            type: 'text',
                            header: t('Date'),
                            field: 'createdAt',
                            sortable: true,
                            format: (value) => formatDate(value),
                        },
                    ]}
                />
            </DialogContent>
        </Dialog>
    );
};
