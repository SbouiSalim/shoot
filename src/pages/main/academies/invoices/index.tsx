import { useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import { Box, Paper, Typography } from '@mui/material';

import { Button, Column, Form, Row, Search, Table } from '@/components';
import { useAcademyInvoicesQuery } from '@/graphql/types';
import { formatNames } from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';

import MonthlyStatsRow from './Row';

import moment from 'moment';

export const Invoices = () => {
    const { t } = useTranslation('Invoices');
    const [statsView, setStatsView] = useState(true);
    const navigate = useNavigate();
    const methods = useForm<{ search: string }>({
        defaultValues: { search: '' },
    });

    const {
        page = 1,
        limit = 10,
        query,
        sortField,
        sortOrder,
    } = useQueryParams();

    const { data, loading } = useAcademyInvoicesQuery({
        fetchPolicy: 'network-only',
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            academyInvoiceFindOptionsInput: {
                sortOption:
                    sortField && sortOrder
                        ? {
                              field: sortField,
                              order: sortOrder,
                          }
                        : undefined,
                searchOption: query && {
                    fields: ['academy_invoice_id'],
                    value: query,
                },
            },
        },
    });

    if (statsView) {
        return (
            <Column gap={3}>
                <Row justifyContent="space-between" alignItems="start">
                    <Column>
                        <Typography variant="h6">{t('Invoices')}</Typography>
                        <Typography>{t('ViewYourCurrentInvoices')}</Typography>
                    </Column>
                    <Button onClick={() => setStatsView(false)}>
                        {t('NormalView')}
                    </Button>
                </Row>
                <MonthlyStatsRow />
            </Column>
        );
    }

    return (
        <Form methods={methods} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Invoices')}</Typography>
                    <Typography>{t('ViewYourCurrentInvoices')}</Typography>
                </Column>
                <Button onClick={() => setStatsView(true)}>
                    {t('YearlyView')}
                </Button>
            </Row>
            <Column gap={3}>
                <Paper>
                    <Search />
                </Paper>
                <Box
                    onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (!target.closest('.MuiIconButton-root')) {
                            const row = (
                                e.currentTarget as HTMLElement
                            ).closest('[data-row-id]');
                            if (row) {
                                const id = row.getAttribute('data-row-id');
                                if (id) navigate(`${id}`);
                            }
                        }
                    }}
                    sx={{ cursor: 'pointer' }}
                >
                    <Table
                        data={data?.academyInvoices?.data || []}
                        count={data?.academyInvoices?.pageInfo?.totalCount || 0}
                        loading={loading}
                        onRowClick={(row) => {
                            navigate(
                                `/academies/invoices/${row?.academy_invoice_id}`,
                            );
                        }}
                        columns={[
                            {
                                type: 'text',
                                header: t('TypeInvoice'),
                                field: 'type',
                                format: (value) => t(value) || '-',
                            },
                            {
                                type: 'text',
                                header: t('Name'),
                                format: (row) =>
                                    formatNames(
                                        row.academy_participant?.name,
                                        row.academy_participant?.last_name,
                                    ) || '-',
                            },
                            {
                                type: 'text',
                                header: t('AmountDue'),
                                field: 'amount_to_pay',

                                format: (value) => value || '-',
                            },
                            {
                                type: 'text',
                                header: t('Month'),
                                headerAlign: 'center',
                                cellAlign: 'center',
                                format: (row) =>
                                    `${row.month} / ${row.year}` || '-',
                            },
                            {
                                type: 'status',
                                header: t('Status'),
                                field: 'payment_status',
                                headerAlign: 'center',
                                cellAlign: 'center',
                                sortable: true,
                                format: (value) => t(value),
                                getColor: (value: string) => {
                                    switch (value) {
                                        case 'PAID':
                                            return '#4CAF50';
                                        case 'PENDING':
                                            return '#FFC107';
                                        case 'IGNORED':
                                            return '#F44336';
                                        default:
                                            return '#9E9E9E';
                                    }
                                },
                                getTextColor: () => '#fff',
                                getBorderRadius: () => 16,
                                minWidth: 100,
                            },
                            {
                                type: 'text',
                                header: t('Date'),
                                field: 'created_at',
                                headerAlign: 'center',
                                cellAlign: 'center',
                                format: (value) =>
                                    moment(value).format('YYYY-MM-DD HH:mm'),
                            },
                        ]}
                    />
                </Box>
            </Column>
        </Form>
    );
};
