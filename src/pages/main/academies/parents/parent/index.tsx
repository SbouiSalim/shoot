import { useNavigate, useParams } from 'react-router-dom';

import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { Box, Fab, Paper, Typography } from '@mui/material';

import { BackButton, Column, Label, Row, Table } from '@/components';
import { useAcademyGuardianQuery } from '@/graphql/types';
import { formatNames, getStatusColor, getTextStatusColor } from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';

import moment from 'moment';

const perPage = 10;
export const Parent = () => {
    const { id } = useParams();
    const { t } = useTranslation('Parents');
    const navigate = useNavigate();
    const { page = 1, limit = perPage } = useQueryParams();

    const { data, loading } = useAcademyGuardianQuery({
        variables: {
            uniqueInput: {
                id: id ?? '',
            },
            paginationInput: {
                page: page,
                limit: limit,
            },
        },
    });

    return (
        <Column gap={2}>
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
            </Row>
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
                <Typography variant="h6">{t('ParentDetails')}</Typography>
                <Box
                    display="grid"
                    gridTemplateColumns="repeat(auto-fit, minmax(350px, 1fr))"
                    gap={3}
                >
                    <Label Title={t('CIN')}>
                        {data?.academyGuardian?.identifier || '-'}
                    </Label>
                    <Label Title={t('ParentName')}>
                        {formatNames(
                            data?.academyGuardian?.first_name,
                            data?.academyGuardian?.last_name,
                        )}
                    </Label>
                    <Label Title={t('Email')}>
                        {data?.academyGuardian?.email || '-'}
                    </Label>
                    <Label Title={t('Job')}>
                        {data?.academyGuardian?.job || '-'}
                    </Label>
                    <Label Title={t('Phone')}>
                        {data?.academyGuardian?.phone || '-'}
                    </Label>
                    <Label Title={t('SecondPhone')}>
                        {data?.academyGuardian?.second_phone || '-'}
                    </Label>
                    <Label Title={t('Note')}>
                        {data?.academyGuardian?.note || '-'}
                    </Label>
                </Box>
            </Paper>
            <Table
                data={data?.academyGuardian?.invoices?.data || []}
                count={
                    data?.academyGuardian?.invoices?.pageInfo?.totalCount || 0
                }
                loading={loading}
                onRowClick={(row) => {
                    navigate(`/academies/invoices/${row?.academy_invoice_id}`);
                }}
                columns={[
                    {
                        type: 'text',
                        header: t('ID'),
                        field: 'academy_invoice_id',
                    },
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
                        format: (value) =>
                            value.amount_to_pay - value.paid_amount || '-',
                    },
                    {
                        type: 'status',
                        header: t('Status'),
                        field: 'payment_status',
                        headerAlign: 'center',
                        cellAlign: 'center',
                        format: (value) => t(value),
                        getColor: (value) => getStatusColor(value),
                        getTextColor: (value) => getTextStatusColor(value),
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
                title={t('InvoiceList')}
            />
            <Table
                data={data?.academyGuardian?.participants?.data || []}
                count={0}
                loading={loading}
                hidePagination
                onRowClick={(row) => {
                    navigate(
                        `/academies/invoices/${row?.academy_participant_id}`,
                    );
                }}
                columns={[
                    {
                        type: 'node',
                        header: t('name'),
                        headerAlign: 'start',
                        cellAlign: 'start',
                        render: (row) => (
                            <Box position="relative">
                                <Box
                                    sx={{
                                        paddingInlineStart: '20px',
                                        '&::before': {
                                            content: '""',
                                            position: 'absolute',
                                            borderRadius: '2px',
                                            top: '50%',
                                            insetInlineStart: '0',
                                            transform: 'translateY(-50%)',
                                            width: '10px',
                                            transition: 'background-color 3s',
                                            height: '30px',
                                            backgroundColor:
                                                row?.academy_group?.color,
                                        },
                                    }}
                                >
                                    {row?.academy_group?.name}
                                </Box>
                            </Box>
                        ),
                    },
                    {
                        type: 'image',
                        header: t('Photo'),
                        field: 'image',
                        valueKey: 'url',
                        width: 40,
                        height: 40,
                    },
                    {
                        type: 'text',
                        header: t('Name'),
                        format: (value) =>
                            formatNames(value?.name, value?.last_name) || '-',
                    },

                    {
                        type: 'status',
                        header: t('Status'),
                        field: 'status',
                        headerAlign: 'center',
                        cellAlign: 'center',
                        format: (value) => t(value),
                        getColor: (value) => getStatusColor(value),
                        getTextColor: (value) => getTextStatusColor(value),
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
                title={t('ParticipantList')}
            />
            <Fab
                color="secondary"
                aria-label="edit"
                onClick={() => navigate(`/academies/parents/edit/${id}`)}
                sx={{
                    position: 'fixed',
                    bottom: 16,
                    right: 16,
                }}
            >
                <EditRoundedIcon />
            </Fab>
        </Column>
    );
};
