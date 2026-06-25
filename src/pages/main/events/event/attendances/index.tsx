import { useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import { Button, Paper, Tooltip, Typography } from '@mui/material';

import { PresenceStatusBtn } from './styles';

import { PresenceStatus, Props } from './types';

import {
    Column,
    Container,
    ModalConfirmation,
    Row,
    Search,
    Table,
} from '@/components';
import { ColumnConfig } from '@/components/Commons/Table/types';
import { Svgs } from '@/constants';
import {
    AcademyPresenceStatus,
    MyStadiumEventQuery,
    useDeleteAcademyEventAttendanceMutation,
    useUpdateAcademyEventAttendanceMutation,
} from '@/graphql/types';
import { getErrorMessage, getStatusColor } from '@/helpers';
import { getTextStatusColor } from '@/helpers/text_status';
import { useTranslation } from '@/hooks';

import { FormAdd } from './form';

import { toast } from 'sonner';

export const Attendances = ({ data, loading, pageCount, refetch }: Props) => {
    const { t } = useTranslation('Attendances');
    const [showCreateForm, setShowCreateForm] = useState(false);

    const [updateStatus] = useUpdateAcademyEventAttendanceMutation();
    const [selectedAttendance, setSelectedAttendance] = useState<string>('');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteAttendance, { loading: loadingDelete }] =
        useDeleteAcademyEventAttendanceMutation();

    const confirmDeleteAttendance = (attendanceId: string) => {
        setSelectedAttendance(attendanceId);
        setDeleteModalOpen(true);
    };

    const handleStatusUpdate = async (
        id: string,
        newStatus: AcademyPresenceStatus,
    ) => {
        await updateStatus({
            variables: {
                updateAcademyEventAttendanceInput: {
                    presence_status: newStatus,
                    academy_event_attendance_id: id,
                },
            },
            onCompleted: () => {
                toast.success(t('StatusUpdatedSuccessfully'));
                refetch();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };

    const handleDeleteAttendance = async () => {
        if (selectedAttendance) {
            await deleteAttendance({
                variables: {
                    uniqueInput: {
                        id: selectedAttendance,
                    },
                },
                onCompleted: () => {
                    toast.success(t('AttendanceDeletedSuccessfully'));
                    refetch();
                    setDeleteModalOpen(false);
                    setSelectedAttendance('');
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        }
    };

    type AttendanceType = NonNullable<
        MyStadiumEventQuery['myStadiumEvent']
    >['attendance']['data'][0];

    const columns: ColumnConfig<AttendanceType>[] = [
        {
            type: 'image',
            header: t('Image'),
            width: 50,
            valueKey: 'academy_participant.image?.url',
            alt: (row) => row.academy_participant?.name || '',
        },
        {
            type: 'text',
            header: t('LastName'),
            format: (value: {
                academy_participant?: {
                    last_name: string;
                };
            }) => value.academy_participant?.last_name || '-',
        },
        {
            type: 'text',
            header: t('Name'),
            format: (value: {
                academy_participant?: {
                    name: string;
                };
            }) => value.academy_participant?.name || '-',
        },
        {
            type: 'node',
            header: t('PresenceStatus'),
            field: 'presence_status',
            render: (row) => (
                <Row width="auto" gap={2}>
                    {[
                        { status: PresenceStatus.PRESENT, label: 'P' },
                        { status: PresenceStatus.ABSENT, label: 'A' },
                        { status: PresenceStatus.LEAVE, label: 'L' },
                    ].map((statusItem) => (
                        <PresenceStatusBtn
                            key={statusItem.status}
                            status={
                                row.presence_status === statusItem.status
                                    ? statusItem.status
                                    : undefined
                            }
                            onClick={(e) => {
                                e.stopPropagation();
                                handleStatusUpdate(
                                    row.academy_event_attendance_id,
                                    statusItem.status,
                                );
                            }}
                        >
                            <Tooltip title={t(statusItem.status)}>
                                <span>{statusItem.label}</span>
                            </Tooltip>
                        </PresenceStatusBtn>
                    ))}
                </Row>
            ),
        },
        {
            type: 'text',
            header: t('Note'),
            field: 'note',
            format: (value: string) => value || '-',
        },
        {
            type: 'status',
            header: t('ParticipantStatus'),
            format: (value: {
                academy_participant: {
                    status: string;
                };
            }) => t(value.academy_participant.status),
            variant: 'filled',
            getColor: (value) =>
                getStatusColor(value.academy_participant.status),
            getTextColor: (value) =>
                getTextStatusColor(value.academy_participant.status),
            getBorderRadius: () => 16,
            minWidth: 100,
            headerAlign: 'center',
            cellAlign: 'center',
        },
        {
            type: 'actions',
            header: t('Actions'),
            field: 'academy_event_attendance_id',
            headerAlign: 'end',
            cellAlign: 'end',
            getActions: (row) => [
                {
                    icon: <Svgs.Trash />,
                    onClick: () =>
                        confirmDeleteAttendance(
                            row.academy_event_attendance_id,
                        ),
                    tooltip: t('Delete'),
                },
            ],
        },
    ];

    return (
        <Column gap={3}>
            <Row justifyContent="space-between" alignItems="center">
                <Typography variant="h6">{t('AttendanceList')}</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setShowCreateForm(!showCreateForm)}
                    disableElevation
                >
                    {showCreateForm ? t('Close') : t('CreateAttendance')}
                </Button>
            </Row>
            <Container
                flexLeft={1}
                flexRight={1}
                gap={1}
                visibilityLeft={!!showCreateForm}
            >
                <Table
                    columns={columns}
                    loading={loading}
                    data={data || []}
                    count={pageCount}
                    search={<Search />}
                />

                {showCreateForm && (
                    <Paper sx={{ p: 2 }}>
                        <FormAdd
                            refetch={refetch}
                            handleClose={() => setShowCreateForm(false)}
                        />
                    </Paper>
                )}
            </Container>
            <ModalConfirmation
                title={t('DeleteAttendance')}
                message={t('AreYouSureToDeleteAttendance')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteAttendance}
                handleClose={() => setDeleteModalOpen(false)}
                open={deleteModalOpen}
                isDelete
                rightLoading={loadingDelete}
            />
        </Column>
    );
};

export default Attendances;
