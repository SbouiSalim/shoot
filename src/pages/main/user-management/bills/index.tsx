import { useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import { Box, Paper, Typography } from '@mui/material';

import { Column, Form, Row, Search, Table } from '@/components';
import { useGetBillsQuery } from '@/graphql/types';
import { formatNames, getStatusColor } from '@/helpers';
import { getTextStatusColor } from '@/helpers/text_status';
import { useQueryParams, useTranslation } from '@/hooks';

import moment from 'moment';

export const Bills = () => {
    const { t } = useTranslation('Bills');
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

    const { data, loading } = useGetBillsQuery({
        fetchPolicy: 'network-only',
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            stadiumBillFindOptionsInput: {
                sortOption: sortField && {
                    field: sortField,
                    order: sortOrder,
                },
                searchOption: query && {
                    value: query,
                    fields: ['stadium_bill_id'],
                },
            },
        },
    });

    return (
        <Form methods={methods} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Bills')}</Typography>
                    <Typography>{t('ViewYourCurrentBills')}</Typography>
                </Column>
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
                        data={data?.stadiumBills?.data || []}
                        onRowClick={(row) => {
                            navigate(`${row?.stadium_bill_id}`);
                        }}
                        count={data?.stadiumBills?.pageInfo?.totalCount || 0}
                        loading={loading}
                        columns={[
                            {
                                type: 'text',
                                header: t('Employee'),

                                format: (row) =>
                                    formatNames(
                                        row.employee?.optional_name,
                                        row.employee?.optional_last_name,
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
                                sortable: true,
                                format: (value) => t(value),
                                getColor: (value) => getStatusColor(value),
                                getTextColor: (value) =>
                                    getTextStatusColor(value),
                                getBorderRadius: () => 16,
                                minWidth: 100,
                            },
                            {
                                type: 'text',
                                header: t('Date'),
                                field: 'to_pay_before',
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
