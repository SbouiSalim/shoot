import { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { Box, CircularProgress, Paper, Typography } from '@mui/material';

import { Button, Column, Image, Row, Search, Table } from '@/components';
import { Filter } from '@/components/Commons/filter';
import { FilterItem } from '@/components/Commons/filter/types';
import { Images } from '@/constants';
import {
    GetParticipantsWithInvoicesQuery,
    useGetParticipantsWithInvoicesLazyQuery,
    useGetParticipantsWithInvoicesQuery,
} from '@/graphql/types';
import { exportCSV, formatNames } from '@/helpers';
import {
    useQueryParams,
    useQueryUpdate,
    useTheme,
    useTranslation,
} from '@/hooks';

import InvoiceDetailsModal from './components/InvoiceDetailsModal';
import { FormatCSV } from './formatCsv';

import moment from 'moment';

type ParticipantType =
    GetParticipantsWithInvoicesQuery['academyParticipants']['data'][0];

const MonthlyStatsRow = () => {
    const { t } = useTranslation('Invoices');
    const {
        page = 1,
        limit = 10,
        query,
        sortField = 'name',
        sortOrder = 'asc',
        invoice_filter = 'false',
        invoice_types = [],
        invoice_year = '',
        invoice_month = '',
    } = useQueryParams();
    const updateQuery = useQueryUpdate();
    const currentYear = new Date().getFullYear();
    const { dir } = useTheme();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedParticipantId, setSelectedParticipantId] = useState<
        string | null
    >(null);

    const { data, loading } = useGetParticipantsWithInvoicesQuery({
        variables: {
            paginationInput: { limit: Number(limit), page: Number(page) },
            academyInvoiceFindOptionsInput: {
                filterOptions: [
                    {
                        field: 'year',
                        values: [currentYear.toString()],
                    },
                    {
                        field: 'type',
                        values: [
                            'ACADEMY_INSURANCE_INVOICE',
                            'ACADEMY_REGISTRATION_FEE_INVOICE',
                        ],
                    },
                ],
            },
            academyParticipantFindOptionsInput: {
                sortOption: {
                    field: sortField,
                    order: sortOrder,
                },

                searchOption: {
                    fields: [
                        'guardian_identifier',
                        'guardian_last_name',
                        'guardian_name',
                        'last_name',
                        'name',
                    ],
                    value: query,
                },
                has_unpaid_invoice: invoice_filter === 'true',
                ...(invoice_types.length > 0 && {
                    has_unpaid_invoice_types: invoice_types.split(','),
                }),
                ...(invoice_year !== '' && {
                    has_unpaid_invoice_year: Number(
                        moment(invoice_year).year(),
                    ),
                }),
                ...(invoice_month !== '' && {
                    has_unpaid_invoice_month: Number(
                        moment(invoice_month).month() + 1,
                    ),
                }),
            },
        },
    });
    const [LazyData, { loading: exportLoading }] =
        useGetParticipantsWithInvoicesLazyQuery({
            fetchPolicy: 'network-only',
            onCompleted: (data) => {
                exportCSV(
                    FormatCSV(data?.academyParticipants.data, t),
                    'Invoices',
                );
            },
            variables: {
                academyParticipantFindOptionsInput: {
                    sortOption: {
                        field: sortField,
                        order: sortOrder,
                    },
                    searchOption: {
                        fields: [
                            'guardian_identifier',
                            'guardian_last_name',
                            'guardian_name',
                            'last_name',
                            'name',
                        ],
                        value: query,
                    },
                },
            },
        });

    // Clear invoice types and year when invoice filter is set to false
    useEffect(() => {
        if (
            invoice_filter === 'false' &&
            (invoice_types.length > 0 || invoice_year)
        ) {
            updateQuery({
                invoice_types: null,
                invoice_year: null,
            });
        }
    }, [invoice_filter]);

    return (
        <Column gap={2}>
            <Paper>
                <Row justifyContent="space-between" alignItems="center" gap={1}>
                    <Search />
                    <Box>
                        {' '}
                        <Filter
                            items={[
                                {
                                    type: 'switch',
                                    name: 'invoice_filter',
                                    label: t('UnpaidInvoices'),
                                    defaultValue:
                                        invoice_filter === 'true'
                                            ? 'true'
                                            : 'false',
                                    options: [],
                                },
                                ...(invoice_filter === 'true'
                                    ? [
                                          {
                                              type: 'checkbox',
                                              name: 'invoice_types',
                                              label: t('InvoiceTypes'),
                                              options: [
                                                  {
                                                      value: 'ACADEMY_INSURANCE_INVOICE',
                                                      label: t(
                                                          'ACADEMY_INSURANCE_INVOICE',
                                                      ),
                                                  },
                                                  {
                                                      value: 'ACADEMY_OUTFIT_INVOICE',
                                                      label: t(
                                                          'ACADEMY_OUTFIT_INVOICE',
                                                      ),
                                                  },
                                                  {
                                                      value: 'ACADEMY_REGISTRATION_FEE_INVOICE',
                                                      label: t(
                                                          'ACADEMY_REGISTRATION_FEE_INVOICE',
                                                      ),
                                                  },
                                                  {
                                                      value: 'ACADEMY_SUBSCRIPTION_INVOICE',
                                                      label: t(
                                                          'ACADEMY_SUBSCRIPTION_INVOICE',
                                                      ),
                                                  },
                                              ],
                                          } as FilterItem,
                                          {
                                              type: 'date',
                                              name: 'invoice_year',
                                              label: t('InvoiceYear'),
                                              views: ['year'],
                                              defaultValue:
                                                  invoice_year ||
                                                  currentYear.toString(),
                                          } as FilterItem,

                                          {
                                              type: 'date',
                                              name: 'invoice_month',
                                              label: t('Month'),
                                              views: ['month'],
                                              defaultValue: invoice_month,
                                          } as FilterItem,
                                      ]
                                    : []),
                            ]}
                        />
                    </Box>
                    <Button
                        variant="contained"
                        onClick={() => LazyData()}
                        disabled={exportLoading}
                    >
                        {exportLoading ? (
                            <CircularProgress size={20} color="inherit" />
                        ) : (
                            t('Export')
                        )}
                    </Button>
                </Row>
            </Paper>
            {loading ? (
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '200px',
                    }}
                >
                    <CircularProgress size={60} />
                </Box>
            ) : !data?.academyParticipants?.data?.length ? (
                <>
                    <Row justifyContent="center" alignItems="center">
                        <Image width={400} src={Images.noData} alt="image" />
                    </Row>
                    <Row justifyContent="center" alignItems="center">
                        <Typography variant="subtitle2">
                            No Data Found!
                        </Typography>
                    </Row>
                </>
            ) : (
                <Table
                    data={data?.academyParticipants?.data || []}
                    count={data?.academyParticipants?.pageInfo?.totalCount || 0}
                    loading={loading}
                    showIndex
                    onRowClick={(row: ParticipantType) =>
                        navigate(`/academies/participants/${row?.id}`)
                    }
                    columns={[
                        {
                            type: 'node',
                            header: t('Participant'),
                            headerAlign: 'start',
                            cellAlign: 'start',
                            minWidth: 180,
                            render: (row: ParticipantType) => (
                                <Column>
                                    <Typography whiteSpace="nowrap">
                                        {formatNames(row.name, row.last_name)}
                                    </Typography>
                                </Column>
                            ),
                        },
                        {
                            type: 'node',
                            header: t('Parent'),
                            headerAlign: 'start',
                            cellAlign: 'start',
                            minWidth: 180,
                            render: (row: ParticipantType) => (
                                <Column>
                                    <Typography whiteSpace="nowrap">
                                        {formatNames(
                                            row.academy_guardian?.first_name,
                                            row.academy_guardian?.last_name,
                                        )}
                                    </Typography>
                                    <Typography
                                        color="#ACACAC"
                                        whiteSpace="nowrap"
                                        dir="ltr"
                                    >
                                        {row.academy_guardian?.phone || '-'}
                                    </Typography>
                                </Column>
                            ),
                        },
                        {
                            type: 'node',
                            header: t('InscriptionStatus'),
                            headerAlign: 'center',
                            cellAlign: 'center',
                            minWidth: 120,
                            render: (row: ParticipantType) => {
                                const registrationInvoice =
                                    row.invoices?.data?.find(
                                        (x) =>
                                            x.type ===
                                            'ACADEMY_REGISTRATION_FEE_INVOICE',
                                    );

                                if (!registrationInvoice)
                                    return (
                                        <Typography color="text.secondary">
                                            -
                                        </Typography>
                                    );

                                const insuranceUnpaidStatuses = [
                                    'PENDING',
                                    'IGNORED',
                                    'CANCELED',
                                    'FAILED',
                                ];
                                const isUnpaid =
                                    insuranceUnpaidStatuses.includes(
                                        registrationInvoice.payment_status,
                                    );

                                const statusText = isUnpaid
                                    ? t('Unpaid')
                                    : t('Paid');
                                const textColor = isUnpaid
                                    ? 'error'
                                    : 'success.main';

                                return (
                                    <Typography color={textColor}>
                                        {statusText}
                                    </Typography>
                                );
                            },
                        },
                        {
                            type: 'node',
                            header: t('InsuranceStatus'),
                            headerAlign: 'center',
                            cellAlign: 'center',
                            minWidth: 120,
                            render: (row: ParticipantType) => {
                                const insuranceInvoice =
                                    row.invoices?.data?.find(
                                        (x) =>
                                            x.type ===
                                            'ACADEMY_INSURANCE_INVOICE',
                                    );

                                if (!insuranceInvoice)
                                    return (
                                        <Typography color="text.secondary">
                                            -
                                        </Typography>
                                    );

                                const insuranceUnpaidStatuses = [
                                    'PENDING',
                                    'IGNORED',
                                    'CANCELED',
                                    'FAILED',
                                ];
                                const isUnpaid =
                                    insuranceUnpaidStatuses.includes(
                                        insuranceInvoice.payment_status,
                                    );

                                const statusText = isUnpaid
                                    ? t('Unpaid')
                                    : t('Paid');
                                const textColor = isUnpaid
                                    ? 'error'
                                    : 'success.main';

                                return (
                                    <Typography color={textColor}>
                                        {statusText}
                                    </Typography>
                                );
                            },
                        },
                        {
                            type: 'actions',
                            header: t('PaymentDetails'),
                            headerAlign: 'end',
                            cellAlign: 'end',
                            getActions: () => [
                                {
                                    icon: (
                                        <Row alignItems="center" gap={1}>
                                            <Typography
                                                variant="body2"
                                                color="primary"
                                            >
                                                {t('PaymentDetails')}
                                            </Typography>
                                            <Image
                                                src={Images.directionRight}
                                                alt="direction"
                                                sx={{
                                                    transform:
                                                        dir === 'rtl'
                                                            ? 'rotate(180deg)'
                                                            : 'none',
                                                }}
                                            />
                                        </Row>
                                    ),
                                    onClick: (row) => {
                                        setSelectedParticipantId(row.id);
                                        setIsModalOpen(true);
                                    },
                                },
                            ],
                        },
                    ]}
                />
            )}
            <InvoiceDetailsModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                participantId={selectedParticipantId || ''}
            />
        </Column>
    );
};

export default MonthlyStatsRow;
