/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Menu, MenuItem, Paper, Typography } from '@mui/material';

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
import { ModalAddMaintenance } from '@/components/ui/modals/modalAddMaintenance/modalAddMaintenance';
import { ModalAddMatchReservation } from '@/components/ui/modals/modalAddMatchReservation/modalAddMatchReservation';
import { Svgs } from '@/constants';
import {
    GetMyEventsQuery,
    useDeleteStadiumEventMutation,
    useGetMyEventsQuery,
} from '@/graphql/types';
import { formatNames, getErrorMessage, getStatusColor } from '@/helpers';
import { getTextStatusColor } from '@/helpers/text_status';
import { useQueryParams, useTranslation } from '@/hooks';

import moment from 'moment';
import { toast } from 'sonner';

type EventType = GetMyEventsQuery['currentStadiumEvents']['data'][0];

const EventList = () => {
    const { t } = useTranslation('Events');
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<string>('');
    const [isOpenAddEvent, setIsOpenAddEvent] = useState(false);
    const [isOpenAddMaintenanceEvent, setIsOpenAddMaintenanceEvent] =
        useState(false);

    const {
        page = 1,
        limit = 10,
        query,
        sortField,
        sortOrder,
        approvalStatus,
        eventType,
        status,
    } = useQueryParams();

    const { data, loading, refetch } = useGetMyEventsQuery({
        fetchPolicy: 'cache-and-network',
        variables: {
            paginationInput: { page: Number(page), limit: Number(limit) },
            stadiumEventFindOptionsInput: {
                filterOptions: [
                    {
                        field: 'status',
                        values: status?.split(','),
                    },
                    {
                        field: 'approval_status',
                        values: approvalStatus?.split(','),
                    },
                    {
                        field: 'stadium_event_type',
                        values: eventType?.split(','),
                    },
                ],
                searchOption: query
                    ? {
                          value: query,
                          fields: [
                              'client_optional_name',
                              'client_optional_phone',
                              'name',
                              'created_for_first_name',
                              'stadium_name',
                          ],
                      }
                    : undefined,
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

    const [deleteEvent, { loading: loadingDelete }] =
        useDeleteStadiumEventMutation();

    const confirmDeleteEvent = (eventId: string) => {
        setSelectedEvent(eventId);
        setDeleteModalOpen(true);
    };

    const handleDeleteEvent = async () => {
        if (selectedEvent) {
            await deleteEvent({
                variables: {
                    uniqueInput: {
                        id: selectedEvent,
                    },
                },
                onCompleted: () => {
                    toast.success(t('EventDeletedSuccessfully'));
                    refetch();
                    setDeleteModalOpen(false);
                    setSelectedEvent('');
                },
                onError: (error) => getErrorMessage(error),
            });
        }
    };

    const onShowModalAddEvent = () => {
        setIsOpenAddEvent(true);
    };
    const onCloseModalAddEvent = () => {
        setIsOpenAddEvent(false);
    };

    const onShowModalAddMaintenanceEvent = () => {
        setIsOpenAddMaintenanceEvent(true);
        handleClose();
    };
    const onCloseModalAddMaintenanceEvent = () => {
        setIsOpenAddMaintenanceEvent(false);
    };

    const onClickAddEvent = () => {
        onShowModalAddEvent();
        handleClose();
    };

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const columns: ColumnConfig<EventType>[] = [
        {
            type: 'text',
            header: t('StadiumEventType'),
            field: 'stadium_event_type',
            format: (value: any) => t(value || ''),
        },
        {
            type: 'text',
            header: t('Reservation'),
            headerAlign: 'center',
            cellAlign: 'center',
            field: 'name',
            format: (value: any) => value || '-',
        },
        {
            type: 'text',
            header: t('ReservedBy'),
            cellAlign: 'center',
            headerAlign: 'center',
            format: (value: any) => {
                if (!value?.first_name && !value?.last_name) {
                    return value?.client_optional_name;
                }
                return formatNames(value?.first_name, value?.last_name);
            },
        },
        {
            type: 'text',
            header: t('PhoneNumber'),
            direction: 'ltr',
            headerAlign: 'center',
            cellAlign: 'center',
            field: 'client_optional_phone',
            format: (value: any) => value || '-',
        },
        {
            type: 'text',
            header: t('PaidAmount'),
            headerAlign: 'center',
            cellAlign: 'center',
            format: function (value: any) {
                const paidAmount = value?.paid_amount ?? 0;
                const amountToPay = value?.amount_to_pay ?? 0;
                return `${paidAmount} / ${amountToPay}`;
            },
        },
        {
            type: 'text',
            header: t('DateTime'),
            headerAlign: 'center',
            cellAlign: 'center',
            format: function (value: any) {
                return `${moment(new Date(value?.start_date_time)).format('MMM D, YYYY HH:mm[h]')} | ${moment(new Date(value?.end_date_time)).format('HH:mm[h]')}`;
            },
        },
        {
            type: 'status',
            header: t('EventState'),
            field: 'status',
            headerAlign: 'center',
            format: function (value: any) {
                const row = this as unknown as EventType;
                return t(
                    row.approval_status === 'EXPIRED'
                        ? 'EXPIRED'
                        : (value as string),
                );
            },
            cellAlign: 'center',
            getColor: (value) => getStatusColor(value),
            getTextColor: (value) => getTextStatusColor(value),
            getBorderRadius: () => 16,
            minWidth: 100,
            variant: 'filled',
        },
        {
            type: 'status',
            header: t('Status'),
            field: 'approval_status',
            headerAlign: 'center',
            getBorderRadius: () => 16,
            minWidth: 100,
            cellAlign: 'center',
            format: (value: any) => t(value as string),
            getColor: (value) => getStatusColor(value),
            getTextColor: (value) => getTextStatusColor(value),
            variant: 'filled',
        },
        {
            type: 'actions',
            header: t('Actions'),
            field: 'stadium_event_id',
            headerAlign: 'end',
            cellAlign: 'end',
            getActions: (row) => [
                {
                    icon: <Svgs.Trash />,
                    onClick: () => confirmDeleteEvent(row.stadium_event_id),
                    tooltip: t('Delete'),
                },
            ],
        },
    ];

    return (
        <Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">
                        {t('EventsReservations')}
                    </Typography>
                    <Typography>{t('ViewCurrentReservations')}</Typography>
                </Column>
                <Button
                    onClick={handleClick}
                    variant="contained"
                    disableElevation
                    endIcon={<KeyboardArrowDownIcon />}
                    minWidth={162}
                >
                    {t('AddEvent')}
                </Button>
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                    }}
                    PaperProps={{
                        sx: {
                            backgroundColor: '#1F1F1F',
                            color: 'white',
                            borderRadius: '0 0 8px 8px',
                            width: anchorEl ? anchorEl.clientWidth : 'auto',
                        },
                    }}
                >
                    <MenuItem
                        onClick={onClickAddEvent}
                        sx={{
                            fontSize: '16px',
                            '&:hover': { backgroundColor: '#333' },
                        }}
                    >
                        {t('MATCH_RESERVATION')}
                    </MenuItem>
                    <MenuItem
                        onClick={onShowModalAddMaintenanceEvent}
                        sx={{
                            fontSize: '16px',
                            '&:hover': { backgroundColor: '#333' },
                        }}
                    >
                        {t('MAINTENANCE')}
                    </MenuItem>
                </Menu>
            </Row>
            <Column gap={3}>
                <Paper>
                    <Row gap={2}>
                        <Row flex={1}>
                            <Search />
                        </Row>
                        <Filter
                            items={[
                                {
                                    type: 'checkbox',
                                    name: 'status',
                                    label: t('Status'),
                                    options: [
                                        { label: t('ACTIVE'), value: 'ACTIVE' },
                                        {
                                            label: t('INACTIVE'),
                                            value: 'INACTIVE',
                                        },
                                        { label: t('ENDED'), value: 'ENDED' },
                                    ],
                                },
                                {
                                    type: 'checkbox',
                                    name: 'approvalStatus',
                                    label: t('ApprovalStatus'),
                                    options: [
                                        {
                                            label: t('ACCEPTED'),
                                            value: 'ACCEPTED',
                                        },
                                        {
                                            label: t('PENDING'),
                                            value: 'PENDING',
                                        },
                                        {
                                            label: t('CANCELED'),
                                            value: 'CANCELED',
                                        },
                                        {
                                            label: t('EXPIRED'),
                                            value: 'EXPIRED',
                                        },
                                    ],
                                },
                                {
                                    type: 'checkbox',
                                    name: 'eventType',
                                    label: t('EventType'),
                                    options: [
                                        {
                                            label: t('MATCH_RESERVATION'),
                                            value: 'MATCH_RESERVATION',
                                        },
                                        {
                                            label: t('ACADEMY_SESSION'),
                                            value: 'ACADEMY_SESSION',
                                        },
                                        {
                                            label: t('SUBSCRIPTION_EVENT'),
                                            value: 'SUBSCRIPTION_EVENT',
                                        },
                                        {
                                            label: t('OTHER'),
                                            value: 'OTHER',
                                        },
                                        {
                                            label: t('MAINTENANCE'),
                                            value: 'MAINTENANCE',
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
                    data={data?.currentStadiumEvents?.data || []}
                    count={
                        data?.currentStadiumEvents?.pageInfo?.totalCount || 0
                    }
                    onRowClick={(row) =>
                        navigate(`/events/list/${row.stadium_event_id}`)
                    }
                />
            </Column>
            <ModalAddMatchReservation
                textButton={t('BookNowButton')}
                open={isOpenAddEvent}
                handleClose={onCloseModalAddEvent}
                refetch={refetch}
            />
            <ModalAddMaintenance
                textButton={t('ConfirmMaintenanceEventButton')}
                open={isOpenAddMaintenanceEvent}
                handleClose={onCloseModalAddMaintenanceEvent}
                refetch={refetch}
            />
            <ModalConfirmation
                title={t('DeleteEvent')}
                message={t('AreYouSureToDeleteEvent')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteEvent}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
                rightLoading={loadingDelete}
            />
        </Column>
    );
};

export default EventList;
