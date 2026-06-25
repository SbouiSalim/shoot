import { useEffect, useMemo } from 'react';

import { Close as CloseIcon } from '@mui/icons-material';
import {
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Typography,
} from '@mui/material';

import { AbsentParticipant, AbsentParticipantsModalProps } from './types';

import { Column, Row, Table } from '@/components';
import { useGetAbsentParticipantsQuery } from '@/graphql/types';
import { useQueryParams, useQueryUpdate, useTranslation } from '@/hooks';

export const AbsentParticipantsModal = ({
    open,
    onClose,
    timeRange,
}: AbsentParticipantsModalProps) => {
    const { t } = useTranslation('Statistic');
    const queryParams = useQueryParams();
    const updateQuery = useQueryUpdate();

    // Get pagination params (using Index 999, so params are 'page999' and 'limit999')
    const page = Number(queryParams['page999'] || 1);
    const limit = Number(queryParams['limit999'] || 5);

    // Initialize default limit to 5 when modal opens
    useEffect(() => {
        if (open && !queryParams['limit999']) {
            updateQuery({
                limit999: 5,
                page999: 1,
            });
        }
    }, [open, queryParams, updateQuery]);

    // Calculate date range based on timeRange
    const startDateTime = useMemo(() => {
        const now = new Date();
        switch (timeRange) {
            case 'DAY':
                now.setDate(now.getDate() - 1);
                break;
            case 'WEEK':
                now.setDate(now.getDate() - 7);
                break;
            case 'MONTH':
                now.setMonth(now.getMonth() - 1);
                break;
            case 'YEAR':
                now.setFullYear(now.getFullYear() - 1);
                break;
        }
        return now;
    }, [timeRange]);

    // Query absent participants
    const { data, loading } = useGetAbsentParticipantsQuery({
        fetchPolicy: 'network-only',
        skip: !open,
        variables: {
            paginationInput: {
                limit,
                page,
            },
            academyParticipantFindOptionsInput: {
                has_absence: true,
                has_absence_after: startDateTime,
            },
            academyEventAttendanceFindOptionsInput: {
                start_date_time: startDateTime,
                filterOption: {
                    field: 'presence_status',
                    values: ['ABSENT'],
                },
            },
        },
    });

    // Transform API data to match component interface
    const participants: AbsentParticipant[] = useMemo(() => {
        if (!data?.academyParticipants?.data) return [];

        return data.academyParticipants.data.map((participant) => {
            const fullName =
                `${participant.name || ''} ${participant.last_name || ''}`.trim();
            const parentFullName = participant.academy_guardian
                ? `${participant.academy_guardian.first_name || ''} ${participant.academy_guardian.last_name || ''}`.trim()
                : undefined;

            return {
                id: participant.academy_participant_id || '',
                participantName: fullName,
                parentName: parentFullName,
                parentPhone: participant.academy_guardian?.phone ?? undefined,
                numberOfAbsentSessions:
                    participant.attendance?.pageInfo?.totalCount || 0,
            };
        });
    }, [data]);

    const count = data?.academyParticipants?.pageInfo?.totalCount || 0;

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
                        {t('AbsentParticipants')}
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Row>
            </DialogTitle>

            <DialogContent>
                <Table
                    data={participants}
                    count={count}
                    loading={loading}
                    Index={999}
                    columns={[
                        {
                            type: 'text',
                            header: t('Participant'),
                            field: 'participantName',
                            // sortable: true,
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
                            header: t('NumberOfAbsentSessions'),
                            field: 'numberOfAbsentSessions',
                            // sortable: true,
                            headerAlign: 'center',
                            cellAlign: 'center',
                        },
                    ]}
                />
            </DialogContent>
        </Dialog>
    );
};
