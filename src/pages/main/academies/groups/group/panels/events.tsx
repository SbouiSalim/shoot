import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { EventsProps } from './types';

import { Column, ModalConfirmation, Search, Table } from '@/components';
import { Svgs } from '@/constants';
import { useDeleteStadiumEventMutation } from '@/graphql/types';
import { getErrorMessage, getStatusColor } from '@/helpers';
import { getTextStatusColor } from '@/helpers/text_status';
import { useTranslation } from '@/hooks';

import moment from 'moment';
import { toast } from 'sonner';

interface StadiumEvent {
    stadium_event_id: string;
    order_in_group?: string | number | null;
    coach?: {
        __typename?: 'StadiumEmployment';
        optional_name?: string | null;
        employee?: {
            __typename?: 'User';
            first_name: string;
            last_name: string;
        } | null;
    } | null;
    turf?: {
        name: string;
    } | null;
    status: string;
    approval_status?: string | null;
    start_date_time: string | Date;
    end_date_time: string | Date;
}

const Events = ({ data, loading, refetch, count }: EventsProps) => {
    const { t } = useTranslation('Events');
    const navigate = useNavigate();
    const [selectedEvent, setSelectedEvent] = useState<string>('');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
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
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        }
    };

    return (
        <Column gap={3}>
            <Table<StadiumEvent>
                data={data}
                loading={loading}
                onRowClick={(row) =>
                    navigate(`/events/list/${row.stadium_event_id}`)
                }
                title={t('Events')}
                search={<Search Index={2} />}
                columns={[
                    {
                        type: 'text',
                        header: t('Order'),
                        field: 'order_in_group',
                        format: (value: string | number | null) => value || '-',
                        sortable: true,
                    },
                    {
                        type: 'text',
                        header: t('Coach'),
                        field: 'coach',
                        format: (value: StadiumEvent['coach']) =>
                            value?.employee
                                ? `${value.employee.first_name} ${value.employee.last_name}`
                                : value?.optional_name || '-',
                        sortable: true,
                    },
                    {
                        type: 'text',
                        header: t('Turf'),
                        field: 'turf',
                        format: (value: StadiumEvent['turf']) =>
                            value?.name || '-',
                        sortable: true,
                    },
                    {
                        type: 'status',
                        header: t('Status'),
                        field: 'status',
                        format: (value: string) => t(value),
                        getColor: (value) => getStatusColor(value),
                        getTextColor: (value) => getTextStatusColor(value),
                        getBorderRadius: () => 16,
                        sortable: true,
                        headerAlign: 'center',
                        cellAlign: 'center',
                        minWidth: 100,
                        variant: 'filled',
                    },
                    {
                        type: 'text',
                        header: t('StartDateTime'),
                        field: 'start_date_time',
                        format: (value: string | Date) =>
                            moment(value).format('YYYY-MM-DD HH:mm'),
                        sortable: true,
                    },
                    {
                        type: 'text',
                        header: t('EndDateTime'),
                        field: 'end_date_time',
                        format: (value: string | Date) =>
                            moment(value).format('YYYY-MM-DD HH:mm'),
                        sortable: true,
                    },
                    {
                        type: 'actions',
                        header: t('Actions'),
                        headerAlign: 'end',
                        cellAlign: 'end',
                        getActions: (row) => [
                            {
                                icon: <Svgs.Trash />,
                                tooltip: t('Delete'),
                                onClick: () =>
                                    confirmDeleteEvent(row.stadium_event_id),
                            },
                        ],
                    },
                ]}
                count={count}
                Index={2}
            />
            <ModalConfirmation
                title={t('DeleteEventGroup')}
                message={t('AreYouSureToDeleteEventGroup')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteEvent}
                handleClose={() => setDeleteModalOpen(false)}
                open={deleteModalOpen}
                isDelete
                rightLoading={loadingDelete}
            />
        </Column>
    );
};

export default Events;
