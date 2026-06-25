import { useState } from 'react';

import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { IconButton, Paper, Typography } from '@mui/material';

import { Column, Container, Row, Search, Table } from '@/components';
import { Filter } from '@/components/Commons/filter';
import { ColumnConfig } from '@/components/Commons/Table/types';
import {
    AcademyPresenceStatus,
    GetParticipantsAttendanceQuery,
    useAcademyGroupsQuery,
    useCoachesQuery,
    useGetCurrentStadiumEventsQuery,
    useGetParticipantsAttendanceQuery,
} from '@/graphql/types';
import { formatNames, getMonthStartAndEnd } from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';

import { addMonths, format, subMonths } from 'date-fns';
import moment from 'moment';

type ParticipantType =
    GetParticipantsAttendanceQuery['academyParticipants']['data'][0];

export const Attendances = () => {
    const { t } = useTranslation('Attendances');
    const { data: groupsData } = useAcademyGroupsQuery();
    const { group, page = 1, limit = 10, query, coach } = useQueryParams();
    const [currentDate, setCurrentDate] = useState(new Date());
    const { data: coachesData } = useCoachesQuery();
    const { data: EventsData } = useGetCurrentStadiumEventsQuery({
        variables: {
            stadiumEventFindOptionsInput: {
                sortOption: { field: 'start_date_time', order: 'asc' },
                filterOptions: [
                    {
                        field: 'academy_group_id',
                        values: group?.split(','),
                    },
                    { field: 'coach_id', values: coach?.split(',') },
                ],
                ...getMonthStartAndEnd(new Date(currentDate)),
            },
        },
    });

    const { data, loading } = useGetParticipantsAttendanceQuery({
        variables: {
            paginationInput: { page: Number(page), limit: Number(limit) },
            academyParticipantFindOptionsInput: {
                searchOption: {
                    fields: [
                        'name',
                        'last_name',
                        'guardian_last_name',
                        'guardian_identifier',
                        'guardian_name',
                    ],
                    value: query,
                },
                filterOptions: [
                    {
                        field: 'academy_group_id',
                        values: group?.split(','),
                    },
                ],
                attended_event_end_date_time: getMonthStartAndEnd(
                    new Date(currentDate),
                ).end_date_time,
                attended_event_start_date_time: getMonthStartAndEnd(
                    new Date(currentDate),
                ).start_date_time,
            },
            academyEventAttendanceFindOptionsInput: getMonthStartAndEnd(
                new Date(currentDate),
            ),
        },
    });

    // Handlers
    const handlePrevious = () => setCurrentDate(subMonths(currentDate, 1));
    const handleNext = () => setCurrentDate(addMonths(currentDate, 1));

    const columns: ColumnConfig<ParticipantType>[] = [
        {
            type: 'text',
            header: t('LastName'),
            field: 'last_name',
        },
        {
            type: 'text',
            header: t('FirstName'),
            field: 'name',
        },
        {
            type: 'text',
            header: t('ParentName'),
            field: 'academy_guardian',
            format: (value) =>
                formatNames(value?.first_name || '', value?.last_name || '') ||
                '',
        },
        ...(EventsData?.currentStadiumEvents?.data.map((event) => ({
            type: 'status' as const,
            header:
                moment(event?.start_date_time).format('HH:mm DD/MM') +
                (event.coach?.optional_name || event.coach?.optional_last_name
                    ? ` (${formatNames(
                          event.coach?.optional_name || '',
                          event.coach?.optional_last_name || '',
                      )})`
                    : ''),
            field: 'attendance' as keyof ParticipantType,
            headerAlign: 'center' as const,
            cellAlign: 'center' as const,
            format: (value: ParticipantType['attendance']) => {
                const attendance = value?.data?.find(
                    (o) => o?.stadium_event_id === event?.stadium_event_id,
                );
                return attendance?.presence_status
                    ? t(attendance.presence_status)
                    : '';
            },
            getColor: (value: ParticipantType['attendance']) => {
                const attendance = value?.data?.find(
                    (o) => o?.stadium_event_id === event?.stadium_event_id,
                );
                const status = attendance?.presence_status;

                if (!status) return 'rgba(100, 100,100, 0.1)';

                switch (status as AcademyPresenceStatus) {
                    case 'PRESENT':
                        return 'rgba(76, 175, 80, 0.1)';
                    case 'LEAVE':
                        return 'rgba(255, 152, 0, 0.1)';
                    case 'ABSENT':
                        return 'rgba(244, 67, 54, 0.1)';
                    case 'PENDING':
                        return 'rgba(255, 193, 7, 0.1)';
                    default:
                        return 'rgba(0, 0, 2, 1)';
                }
            },
            getTextColor: (value: ParticipantType['attendance']) => {
                const attendance = value?.data?.find(
                    (o) => o?.stadium_event_id === event?.stadium_event_id,
                );
                const status = attendance?.presence_status;

                if (!status) return 'rgba(0, 0, 0, 0.38)';

                switch (status as AcademyPresenceStatus) {
                    case 'PRESENT':
                        return '#2e7d32';
                    case 'LEAVE':
                        return '#ed6c02';
                    case 'ABSENT':
                        return '#d32f2f';
                    case 'PENDING':
                        return '#b28704';
                    default:
                        return 'rgba(0, 0, 0, 0.38)';
                }
            },
            getBorderRadius: () => 16,
            minWidth: 100,
            variant: 'filled' as const,
        })) || []),
    ];

    return (
        <Column gap={3}>
            <Column>
                <Typography variant="h6">{t('Attendances')}</Typography>
                <Typography>{t('ViewCurrentAttendances')}</Typography>
            </Column>
            <Paper>
                <Row gap={2}>
                    <Row flex={1}>
                        <Search />
                    </Row>
                    <Filter
                        items={[
                            {
                                type: 'autocomplete',
                                name: 'group',
                                isExternal: true,
                                label: t('Group'),
                                options:
                                    groupsData?.academyGroups?.data.map(
                                        (group) => ({
                                            label: group.name || '',
                                            value: group.academy_group_id,
                                        }),
                                    ) || [],
                                defaultValue:
                                    groupsData?.academyGroups.data[0]
                                        ?.academy_group_id || '',
                            },
                            {
                                type: 'autocomplete',
                                name: 'coach',
                                isExternal: true,
                                label: t('Coach'),
                                options:
                                    coachesData?.coaches?.data.map((coach) => ({
                                        label: coach.optional_name || '',
                                        value: coach.stadium_employment_id,
                                    })) || [],
                            },
                        ]}
                    />
                    <Row
                        width="200px"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <IconButton
                            onClick={handlePrevious}
                            sx={(theme) => ({
                                transform:
                                    theme.direction === 'rtl'
                                        ? 'scaleX(-1)'
                                        : 'scaleX(1)',
                            })}
                        >
                            <ArrowBackIosNewIcon />
                        </IconButton>
                        <Typography>
                            {format(currentDate, 'MMMM yyyy')}
                        </Typography>
                        <IconButton
                            onClick={handleNext}
                            sx={(theme) => ({
                                transform:
                                    theme.direction === 'rtl'
                                        ? 'scaleX(-1)'
                                        : 'scaleX(1)',
                            })}
                        >
                            <ArrowForwardIosIcon />
                        </IconButton>
                    </Row>
                </Row>
            </Paper>
            <Container>
                <Table
                    columns={columns}
                    loading={loading}
                    data={data?.academyParticipants?.data || []}
                    count={data?.academyParticipants?.pageInfo?.totalCount || 0}
                />
                <></>
            </Container>
        </Column>
    );
};

export default Attendances;
