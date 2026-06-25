import { useEffect, useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import LaunchIcon from '@mui/icons-material/Launch';
import { Box, IconButton, Popover, Tooltip, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import { Button, Form, Row, Select } from '@/components';
import { CalendarContainer } from '@/components/Commons/calendar/calendar-container';
import {
    StadiumEventApprovalStatusEnum,
    useDeleteStadiumEventMutation,
    useGetCurrentStadiumEventsQuery,
    useUpdateStadiumEventStatusMutation,
} from '@/graphql/types';
import { useAuth, useTranslation } from '@/hooks';
import {
    DateSelectArg,
    DayCellMountArg,
    SlotLabelContentArg,
} from '@fullcalendar/core';
import { EventInput } from '@fullcalendar/core';
import { EventClickArg, EventContentArg } from '@fullcalendar/core/index.js';
import { EventImpl } from '@fullcalendar/core/internal';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import ReactCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import timelinePlugin from '@fullcalendar/timeline';

import { CreateEventModal } from './createEventModal';
import { isTooCloseToOtherEvents } from './utils';

import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { toast } from 'sonner';

interface StatusFormData {
    status: StadiumEventApprovalStatusEnum;
}

interface StadiumEventData {
    __typename?: 'StadiumEvent';
    stadium_event_id: string;
    name?: string | null;
    description?: string | null;
    extended_end_date_time: Date;
    start_date_time: Date;
    approval_status: StadiumEventApprovalStatusEnum;
    amount_to_pay?: number | null;
    paid_amount?: number | null;
    academy_group?: {
        name: string;
    } | null;
    coach?: {
        optional_name: string | null;
        optional_last_name: string | null;
    } | null;
    created_for?: {
        user_name: string | null;
        email?: {
            email_value: string;
        } | null;
    } | null;
}

interface StadiumEventExtendedProps {
    approval_status: StadiumEventApprovalStatusEnum;
    eventId: string;
    amount_to_pay: number | null;
    paid_amount: number | null;
    description: string | null;
    userName: string | null;
    userEmail: string | null;
    coachName: string | null;
    coachLastName: string | null;
    groupName: string | null;
}

interface StadiumCalendarEvent extends EventInput {
    eventId: string;
    title: string;
    start: Date;
    end: Date;
    backgroundColor: string;
    borderColor: string;
    extendedProps: StadiumEventExtendedProps;
}

const StyledPopover = styled(Popover)(({ theme }) => ({
    '& .MuiPopover-paper': {
        borderRadius: '12px',
        width: '400px',
        backgroundColor: theme.palette.mode === 'dark' ? '#1A1A1A' : '#FFFFFF',
        padding: 0,
        marginTop: '12px',
        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.15)',
        position: 'relative',
        overflow: 'visible',
    },
}));

const TimeBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '8px',
    marginBottom: '8px',
    '& .MuiTypography-root': {
        fontSize: '24px',
        fontWeight: 'bold',
        letterSpacing: '-0.5px',
    },
});

const InfoSection = styled(Box)(({ theme }) => ({
    padding: '16px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242424' : '#F5F5F5',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    '& + &': {
        marginTop: '12px',
    },
}));

const Calendar = () => {
    const { User } = useAuth();
    const {
        i18n: { language },
    } = useTranslation('Auth');
    const { t } = useTranslation('Events');
    const methods = useForm();
    const navigate = useNavigate();

    const { data, refetch } = useGetCurrentStadiumEventsQuery();
    const [deleteEvent, { loading: deleteLoading }] =
        useDeleteStadiumEventMutation();
    const [updateStatus] = useUpdateStadiumEventStatusMutation();
    const [selectedEvent, setSelectedEvent] = useState<EventImpl | null>(null);
    const [createModalVisible, setCreateModalVisible] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [hoveredTime, setHoveredTime] = useState<string | null>(null);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const statusMethods = useForm<StatusFormData>({
        defaultValues: {
            status: selectedEvent?.extendedProps
                ?.approval_status as StadiumEventApprovalStatusEnum,
        },
    });

    const events: StadiumCalendarEvent[] =
        (
            data?.currentStadiumEvents?.data as StadiumEventData[] | undefined
        )?.map((event) => {
            const color =
                event.approval_status === 'ACCEPTED'
                    ? 'green'
                    : event.approval_status === 'PENDING'
                      ? 'orange'
                      : 'red';

            const title =
                event.name ||
                event.academy_group?.name ||
                event.created_for?.user_name ||
                '-';

            return {
                eventId: event.stadium_event_id,
                title,
                start: event.start_date_time,
                end: event.extended_end_date_time,
                backgroundColor: color,
                borderColor: color,
                extendedProps: {
                    approval_status: event.approval_status,
                    eventId: event.stadium_event_id,
                    amount_to_pay: event.amount_to_pay ?? null,
                    paid_amount: event.paid_amount ?? null,
                    description: event.description ?? null,
                    userName: event.created_for?.user_name ?? null,
                    userEmail: event.created_for?.email?.email_value ?? null,
                    coachName: event.coach?.optional_name ?? null,
                    coachLastName: event.coach?.optional_last_name ?? null,
                    groupName: event.academy_group?.name ?? null,
                },
            };
        }) || [];

    useEffect(() => {
        if (selectedEvent) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedEvent]);

    useEffect(() => {
        if (!selectedEvent) return;

        const handleScroll = () => {
            handleClose();
        };

        document.body.style.overflow = 'hidden';

        window.addEventListener('scroll', handleScroll, true);

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('scroll', handleScroll, true);
        };
    }, [selectedEvent]);

    const handleConfirm = () => {
        handleClose();
    };

    const handleReject = () => {
        handleClose();
    };

    const handleDeleteEvent = async () => {
        if (!selectedEvent?.extendedProps?.eventId) return;

        await deleteEvent({
            variables: {
                uniqueInput: {
                    id: selectedEvent.extendedProps.eventId,
                },
            },
            onCompleted: () => {
                toast.success(t('EventDeletedSuccessfully'));
                handleClose();
                refetch();
            },
            onError: (error) => {
                toast.error(error.message);
            },
        });
    };

    const handleClose = () => {
        setCreateModalVisible(false);
        setSelectedEvent(null);
        setAnchorEl(null);
        setStartDate('');
        setEndDate('');
    };

    const handleEventClick = (clickInfo: EventClickArg) => {
        setSelectedEvent(clickInfo.event);
        setAnchorEl(clickInfo.el);
        statusMethods.reset({
            status: clickInfo.event.extendedProps.approval_status,
        });
    };

    const handleSelect = (selectInfo: DateSelectArg) => {
        const startMoment = moment(selectInfo.start);
        const endMoment = moment(selectInfo.end);

        if (!isTooCloseToOtherEvents(startMoment, events)) {
            setStartDate(startMoment.format('YYYY-MM-DD HH:mm'));
            setEndDate(endMoment.format('YYYY-MM-DD HH:mm'));
            setCreateModalVisible(true);
        } else {
            toast.error(t('EventTooCloseToOthers'));
        }
        selectInfo.view.calendar.unselect();
    };

    function renderEventContent(eventInfo: EventContentArg) {
        const formattedDate = moment(eventInfo.event.start).format(
            'DD MMM YYYY',
        );
        const formattedTime =
            moment(eventInfo.event.start).format('HH:mm') +
            '-' +
            moment(eventInfo.event.end).format('HH:mm');

        return (
            <Tooltip
                title={
                    <Box>
                        <Typography variant="body2">
                            {eventInfo.event.title}
                        </Typography>
                        <Typography variant="caption" display="block">
                            {formattedDate}
                        </Typography>
                        <Typography variant="caption" display="block">
                            {formattedTime}
                        </Typography>
                        <Typography
                            variant="caption"
                            display="block"
                            sx={{ textTransform: 'capitalize' }}
                        >
                            {t('Status')}:{' '}
                            {eventInfo.event.extendedProps.approval_status.toLowerCase()}
                        </Typography>
                    </Box>
                }
            >
                <Row
                    alignItems="center"
                    justifyContent="space-between"
                    width="100%"
                    height="100%"
                    px={1}
                    sx={(theme) => ({
                        cursor: 'pointer !important',
                        borderRadius: '3px',
                        '&:hover': {
                            boxShadow: `0px 4px 8px rgba(0, 0, 0, 0.2)`,
                            outline: `1px solid ${theme.palette.primary.main}`,
                        },
                    })}
                >
                    <Box>
                        <Typography noWrap>{eventInfo.event.title}</Typography>
                        <Typography
                            variant="caption"
                            display="block"
                            color="text.secondary"
                        >
                            {formattedTime}
                        </Typography>
                    </Box>
                </Row>
            </Tooltip>
        );
    }

    const renderSlotLabel = (slotInfo: SlotLabelContentArg) => {
        const formattedTime = moment(slotInfo.date).format('HH:mm');
        return (
            <Tooltip title={formattedTime}>
                <Typography variant="caption">{formattedTime}</Typography>
            </Tooltip>
        );
    };

    const handleSlotMouseEnter = (date: Date | undefined) => {
        if (!date) return;
        const formattedTime = moment(date).format('HH:mm');
        setHoveredTime(formattedTime);
    };

    const handleSlotMouseLeave = () => {
        setHoveredTime(null);
    };

    const handleUpdateStatus = async (data: StatusFormData) => {
        if (!selectedEvent?.extendedProps?.eventId) return;

        await updateStatus({
            variables: {
                updateStadiumEventStatusInput: {
                    stadium_event_id: selectedEvent.extendedProps.eventId,
                    status: data.status,
                },
            },
            onCompleted: () => {
                toast.success(t('StatusUpdatedSuccessfully'));
                handleClose();
                refetch();
            },
            onError: (error) => {
                toast.error(error.message);
            },
        });
    };

    const handleNavigateToEvent = (eventId: string) => {
        navigate(`/events/list/${eventId}`);
    };

    return (
        <Form Paper methods={methods}>
            <Box sx={{ position: 'relative' }}>
                <Box
                    sx={{
                        position: 'absolute',
                        insetInlineStart: '190px',
                        top: '26px',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        height: '28px',
                    }}
                >
                    {hoveredTime && (
                        <Typography
                            sx={{
                                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                color: 'white',
                                padding: '4px 8px',
                                borderRadius: '4px',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                marginLeft: '8px',
                            }}
                        >
                            {hoveredTime}
                        </Typography>
                    )}
                </Box>
                <CalendarContainer>
                    <ReactCalendar
                        plugins={[
                            dayGridPlugin,
                            interactionPlugin,
                            listPlugin,
                            timeGridPlugin,
                            timelinePlugin,
                        ]}
                        headerToolbar={{
                            left: 'prev,next today',
                            center: 'title',
                            right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek',
                        }}
                        initialView="timeGridWeek"
                        droppable={false}
                        views={{
                            dayGridMonth: { buttonText: 'Month' },
                            timeGridWeek: { buttonText: 'Week' },
                            timeGridDay: { buttonText: 'Day' },
                            listWeek: { buttonText: 'List' },
                        }}
                        height={800}
                        weekends
                        locale={language === 'ar' ? 'ar-TN' : language}
                        displayEventTime={false}
                        dayMaxEventRows={2}
                        rerenderDelay={10}
                        events={events}
                        eventContent={renderEventContent}
                        eventClick={handleEventClick}
                        dayCellDidMount={(arg: DayCellMountArg) => {
                            const dateStr = moment(arg.date).format(
                                'DD MMM YYYY',
                            );
                            arg.el.setAttribute('title', dateStr);
                        }}
                        slotLabelContent={renderSlotLabel}
                        slotLaneContent={(arg) => (
                            <Box
                                onMouseEnter={() =>
                                    handleSlotMouseEnter(arg.date)
                                }
                                onMouseLeave={handleSlotMouseLeave}
                                data-time={moment(arg.date).format('HH:mm')}
                                sx={{
                                    width: '100%',
                                    height: '100%',
                                    position: 'relative',
                                    cursor: 'pointer',
                                }}
                            />
                        )}
                        slotLabelFormat={{
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: false,
                        }}
                        slotDuration="00:30:00"
                        slotMinTime="06:00:00"
                        slotMaxTime="23:00:00"
                        allDaySlot={false}
                        nowIndicator={true}
                        selectable={true}
                        select={handleSelect}
                        selectMirror={false}
                        unselectAuto={true}
                        unselectCancel=""
                    />
                </CalendarContainer>
            </Box>

            <style>
                {`
                .fc .fc-highlight {
                    background: none !important;
                    border: none !important;
                }
                .fc .fc-timegrid-slot {
                    cursor: pointer !important;
                    transition: background-color 0.2s ease;
                }
                .fc .fc-timegrid-slot:hover {
                    background-color: rgba(0, 123, 255, 0.15) !important;
                }
                .fc .fc-timegrid-slot:hover::after {
                    content: attr(data-time);
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                    background-color: rgba(0, 0, 0, 0.7);
                    color: white;
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-size: 12px;
                    z-index: 5;
                    pointer-events: none;
                }
                .fc .fc-timegrid-col.fc-day-today {
                    background-color: rgba(255, 220, 40, 0.15);
                }
                .fc-event-selected {
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }
                .fc-event {
                    cursor: pointer;
                    border-width: 1px !important;
                }
                .fc-timegrid-event-harness {
                    z-index: 1;
                }
                .fc-timegrid-now-indicator-arrow,
                .fc-timegrid-now-indicator-line {
                    z-index: 3;
                }
                .fc-timegrid-col-events {
                    z-index: 2;
                }
                .fc-timegrid-event {
                    z-index: 1;
                }
                `}
            </style>

            {selectedEvent && (
                <StyledPopover
                    open={Boolean(selectedEvent)}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'center',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'center',
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2,
                            position: 'relative',
                            padding: '24px',
                            borderLeft: '4px solid',
                            borderColor: (theme) =>
                                selectedEvent.extendedProps.approval_status ===
                                'ACCEPTED'
                                    ? theme.palette.success.main
                                    : selectedEvent.extendedProps
                                            .approval_status === 'PENDING'
                                      ? theme.palette.warning.main
                                      : theme.palette.error.main,
                            height: '100%',
                            '&:before': {
                                display: 'none',
                            },
                        }}
                    >
                        <Box>
                            <Typography
                                variant="caption"
                                color="textSecondary"
                                sx={{
                                    display: 'block',
                                    marginBottom: '4px',
                                    fontSize: '0.75rem',
                                }}
                            >
                                {t('Stadium')}
                            </Typography>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontSize: '1.25rem',
                                    fontWeight: 'bold',
                                    lineHeight: 1.2,
                                }}
                            >
                                {User?.currentStadium?.name}
                            </Typography>
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: '10px',
                                    right: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                }}
                            >
                                <IconButton
                                    size="small"
                                    onClick={() =>
                                        handleNavigateToEvent(
                                            selectedEvent.extendedProps.eventId,
                                        )
                                    }
                                    sx={{
                                        backgroundColor: 'background.paper',
                                        boxShadow: 1,
                                        '&:hover': {
                                            backgroundColor: 'action.hover',
                                        },
                                    }}
                                >
                                    <Tooltip title={t('EventDetails')}>
                                        <LaunchIcon fontSize="small" />
                                    </Tooltip>
                                </IconButton>
                                <Box
                                    sx={{
                                        backgroundColor:
                                            selectedEvent.extendedProps
                                                .approval_status === 'ACCEPTED'
                                                ? 'success.main'
                                                : selectedEvent.extendedProps
                                                        .approval_status ===
                                                    'PENDING'
                                                  ? 'warning.main'
                                                  : 'error.main',
                                        px: 2,
                                        py: 0.5,
                                        borderRadius: '20px',
                                        color: 'ButtonText',
                                        fontSize: '0.8125rem',
                                        fontWeight: '500',
                                        textTransform: 'capitalize',
                                        letterSpacing: '0.5px',
                                    }}
                                >
                                    {t(
                                        selectedEvent.extendedProps
                                            .approval_status,
                                    )}
                                </Box>
                            </Box>
                        </Box>

                        <Form
                            methods={statusMethods}
                            onSubmit={handleUpdateStatus}
                            Row
                        >
                            <Row
                                sx={{ gap: 1 }}
                                display="flex"
                                alignItems="center"
                                width="100%"
                            >
                                <Select
                                    name="status"
                                    label={t('Status')}
                                    data={[
                                        'ACCEPTED',
                                        'CANCELED',
                                        'EXPIRED',
                                        'PENDING',
                                        'REJECTED',
                                    ]}
                                    getOptionLabel={(item) => t(item)}
                                    getOptionValue={(item) => item}
                                    size="small"
                                    sx={{ flex: 1 }}
                                />
                                <Button variant="contained" type="submit">
                                    {t('Update')}
                                </Button>
                            </Row>
                        </Form>

                        <TimeBox>
                            <Typography>
                                {moment(selectedEvent.start).format('HH:mm')}
                            </Typography>
                            <ArrowRightAltIcon sx={{ fontSize: 24 }} />
                            <Typography>
                                {moment(selectedEvent.end).format('HH:mm')}
                            </Typography>
                        </TimeBox>

                        <Typography
                            variant="body2"
                            color="textSecondary"
                            align="center"
                        >
                            {moment(selectedEvent.start).format(
                                'dddd, D MMMM YYYY',
                            )}
                        </Typography>

                        <InfoSection>
                            <Typography variant="subtitle1" fontWeight="medium">
                                {selectedEvent.title}
                            </Typography>
                        </InfoSection>

                        <InfoSection>
                            <Typography variant="caption" color="textSecondary">
                                {t('TotalAmount')}
                            </Typography>
                            <Typography variant="subtitle1" fontWeight="medium">
                                {selectedEvent.extendedProps?.amount_to_pay ||
                                    '0.00'}{' '}
                                TND
                            </Typography>
                        </InfoSection>

                        <InfoSection>
                            <Typography variant="caption" color="textSecondary">
                                {t('PaidAmount')}
                            </Typography>
                            <Typography variant="subtitle1" fontWeight="medium">
                                {selectedEvent.extendedProps?.paid_amount ||
                                    '0.00'}{' '}
                                TND
                            </Typography>
                        </InfoSection>

                        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                            {selectedEvent.extendedProps.approval_status ===
                            'PENDING' ? (
                                <>
                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        color="error"
                                        onClick={handleReject}
                                        size="small"
                                    >
                                        {t('Reject')}
                                    </Button>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        color="primary"
                                        onClick={handleConfirm}
                                        size="small"
                                    >
                                        {t('Confirm')}
                                    </Button>
                                </>
                            ) : (
                                selectedEvent.extendedProps.approval_status ===
                                    'ACCEPTED' && (
                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        color="error"
                                        onClick={handleDeleteEvent}
                                        loading={deleteLoading}
                                        size="small"
                                    >
                                        {t('Delete')}
                                    </Button>
                                )
                            )}
                        </Box>
                    </Box>
                </StyledPopover>
            )}

            <CreateEventModal
                open={createModalVisible}
                textButton={t('BookNowButton')}
                handleClose={handleClose}
                refetch={refetch}
                endDate={endDate}
                setEndDate={setEndDate}
                startDate={startDate}
                setStartDate={setStartDate}
            />
        </Form>
    );
};

export default Calendar;
