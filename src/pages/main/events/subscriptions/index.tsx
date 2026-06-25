import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { Paper, Typography } from '@mui/material';

import {
    Button,
    Column,
    ModalConfirmation,
    Row,
    Search,
    Table,
} from '@/components';
import { Filter } from '@/components/Commons/filter';
import { ColumnConfig } from '@/components/Commons/Table/types';
import { ModalAddMatchSubscription } from '@/components/ui/modals/modalAddMatchSubscription/modalAddMatchSubscription';
import { Svgs } from '@/constants';
import {
    GetStadiumEventGroupsQuery,
    useDeleteStadiumEventGroupMutation,
    useGetStadiumEventGroupsQuery,
} from '@/graphql/types';
import { getErrorMessage, getStatusColor } from '@/helpers';
import { getTextStatusColor } from '@/helpers/text_status';
import { useQueryParams, useTranslation } from '@/hooks';

import moment from 'moment';
import { toast } from 'sonner';

type SubscriptionType =
    GetStadiumEventGroupsQuery['stadiumEventGroups']['data'][0];

const Subscription = () => {
    const { t } = useTranslation('Subscription');
    const navigate = useNavigate();
    const [isOpenAddEvent, setIsOpenAddEvent] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedEventGroup, setSelectedEventGroup] = useState<string>('');

    const {
        page = 1,
        limit = 10,
        query,
        type,
        sortField,
        sortOrder,
    } = useQueryParams();

    const { data, loading, refetch } = useGetStadiumEventGroupsQuery({
        fetchPolicy: 'cache-and-network',
        variables: {
            paginationInput: { page: Number(page), limit: Number(limit) },
            stadiumEventGroupFindOptionsInput: {
                searchOption: {
                    fields: [
                        'client_optional_name',
                        'title',
                        'client_optional_phone',
                    ],
                    value: query,
                },
                filterOptions: [
                    {
                        field: 'type',
                        values: type?.split(','),
                    },
                ],
                sortOption: sortField
                    ? {
                          field: sortField,
                          order: sortOrder,
                      }
                    : {
                          field: 'created_at',
                          order: 'desc',
                      },
            },
        },
    });

    const [deleteEventGroup, { loading: loadingDelete }] =
        useDeleteStadiumEventGroupMutation();

    const onShowModalAddEvent = () => setIsOpenAddEvent(true);
    const onCloseModalAddEvent = () => setIsOpenAddEvent(false);

    const confirmDeleteEventGroup = (eventGroupId: string) => {
        setSelectedEventGroup(eventGroupId);
        setDeleteModalOpen(true);
    };

    const handleDeleteEventGroup = async () => {
        if (selectedEventGroup) {
            await deleteEventGroup({
                variables: {
                    uniqueInput: {
                        id: selectedEventGroup,
                    },
                },
                onCompleted: () => {
                    toast.success(t('EventGroupDeletedSuccessfully'));
                    refetch();
                    setDeleteModalOpen(false);
                    setSelectedEventGroup('');
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        }
    };

    const columns: ColumnConfig<SubscriptionType>[] = [
        {
            type: 'text',
            header: t('Title'),
            format: (row: SubscriptionType | null) => row?.title || '-',
        },
        {
            type: 'text',
            header: t('PaidAmount'),
            cellAlign: 'center',
            headerAlign: 'center',
            field: 'paid_amount',
            format: (value: number | null | undefined) => {
                if (typeof value === 'number') {
                    return `${value} TND`;
                }
                return '-';
            },
        },
        {
            type: 'text',
            header: t('AmountToPay'),
            cellAlign: 'center',
            headerAlign: 'center',
            format: (row: SubscriptionType | null) =>
                row?.amount_to_pay ? `${row.amount_to_pay} TND` : '-',
        },
        {
            type: 'status',
            header: t('Status'),
            field: 'status',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (row: string) => t(row || ''),
            getColor: (value) => getStatusColor(value),
            getTextColor: (value) => getTextStatusColor(value),
            variant: 'filled',
            getBorderRadius: () => 16,
            minWidth: 100,
        },
        {
            type: 'text',
            header: t('CreatedAt'),
            cellAlign: 'center',
            headerAlign: 'center',
            field: 'created_at',
            format: (value) => moment(value).format('YYYY-MM-DD HH:mm'),
            sortable: true,
        },
        {
            type: 'text',
            cellAlign: 'center',
            headerAlign: 'center',
            header: t('Count'),
            field: 'completed_events_count',
        },
        {
            type: 'actions',
            header: t('Actions'),
            headerAlign: 'end',
            cellAlign: 'end',
            getActions: (row: SubscriptionType) => [
                {
                    icon: <Svgs.Trash />,
                    onClick: () =>
                        confirmDeleteEventGroup(row.stadium_event_group_id),
                    tooltip: t('Delete'),
                },
            ],
        },
    ];

    return (
        <Column maxWidth="100%" gap={3}>
            <Row
                justifyContent="space-between"
                maxWidth="100%"
                alignItems="start"
            >
                <Column>
                    <Typography variant="h6">
                        {t('EventsReservations')}
                    </Typography>
                    <Typography>{t('ViewCurrentReservations')}</Typography>
                </Column>
                <Button
                    id="demo-customized-button"
                    aria-haspopup="true"
                    variant="contained"
                    disableElevation
                    onClick={onShowModalAddEvent}
                    minWidth={160}
                    startIcon={<AddRoundedIcon />}
                >
                    {t('CreateEventGroup')}
                </Button>
            </Row>
            <Paper>
                <Row gap={2}>
                    <Search />
                    <Filter
                        items={[
                            {
                                type: 'checkbox',
                                name: 'type',
                                label: t('Type'),
                                options: [
                                    {
                                        label: t('SUBSCRIPTION'),
                                        value: 'SUBSCRIPTION',
                                    },
                                    {
                                        label: t('MATCH_RESERVATIONS'),
                                        value: 'MATCH_RESERVATIONS',
                                    },
                                    {
                                        label: t('ACADEMY_GROUP'),
                                        value: 'ACADEMY_GROUP',
                                    },
                                ],
                            },
                        ]}
                    />
                </Row>
            </Paper>
            <Table
                columns={columns}
                loading={loading}
                data={data?.stadiumEventGroups?.data || []}
                count={data?.stadiumEventGroups?.pageInfo?.totalCount || 0}
                onRowClick={(row) =>
                    navigate(
                        `/events/subscription/${row.stadium_event_group_id}`,
                    )
                }
            />
            <ModalAddMatchSubscription
                textButton={t('BookNow')}
                loading={loading}
                refetch={refetch}
                open={isOpenAddEvent}
                handleClose={onCloseModalAddEvent}
            />
            <ModalConfirmation
                title={t('DeleteEventGroup')}
                message={t('AreYouSureToDeleteEventGroup')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteEventGroup}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
                rightLoading={loadingDelete}
            />
        </Column>
    );
};

export default Subscription;
