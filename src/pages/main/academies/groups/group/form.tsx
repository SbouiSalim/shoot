import { useEffect, useState } from 'react';

import { FormProvider, useForm, useWatch } from 'react-hook-form';

import { Paper, Typography } from '@mui/material';

import {
    useCoachesQuery,
    useCreateStadiumEventWithGroupMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useAuth, useTranslation } from '@/hooks';

import { Event, FormAddEventProps, FormProps } from './panels/types';

import {
    Button,
    Column,
    DatePicker,
    Input,
    Row,
    Select,
    TimePicker,
} from '../../../../../components/Commons';

import { toast } from 'sonner';

export const FormAddEvents = (props: FormAddEventProps) => {
    const { handleClose, refetch, loading, academyGroupId } = props;
    const { User } = useAuth();
    const { t } = useTranslation('Groups');
    const [createMatchSubscription] = useCreateStadiumEventWithGroupMutation();
    const { data } = useCoachesQuery();
    const methods = useForm<FormProps>({
        defaultValues: {
            recurrence: 'daily',
            numberOfEvents: 1,
            turf: User?.currentStadium?.turfs?.data?.[0]?.turf_id || '',
            start_date_time: '',
            end_date_time: '',
            coach_id: '',
        },
    });

    const { control, handleSubmit } = methods;
    const dataWatch = useWatch({ control });

    const [events, setEvents] = useState<Event[]>([]);
    useEffect(() => {
        const generateEventDates = (
            startDateTime: string | Date,
            endDateTime: string | Date,
            recurrence: 'daily' | 'weekly' | 'monthly',
            numberOfEvents: number,
        ) => {
            const events: Event[] = [];
            const startDate = new Date(startDateTime);
            const endDate = new Date(endDateTime);

            for (let i = 0; i < numberOfEvents; i++) {
                const eventStartDate = new Date(startDate);
                const eventEndDate = new Date(endDate);

                if (recurrence === 'daily') {
                    eventStartDate.setDate(startDate.getDate() + i);
                    eventEndDate.setDate(endDate.getDate() + i);
                } else if (recurrence === 'weekly') {
                    eventStartDate.setDate(startDate.getDate() + i * 7);
                    eventEndDate.setDate(endDate.getDate() + i * 7);
                } else if (recurrence === 'monthly') {
                    eventStartDate.setMonth(startDate.getMonth() + i);
                    eventEndDate.setMonth(endDate.getMonth() + i);
                }
                events.push({
                    start_date_time:
                        dataWatch?.events?.[i]?.start_date_time ||
                        eventStartDate.toString(),
                    end_date_time:
                        dataWatch?.events?.[i]?.end_date_time ||
                        eventEndDate.toString(),
                    turf_id:
                        numberOfEvents === 1
                            ? dataWatch?.turf || ''
                            : User?.currentStadium?.turfs.data?.[0].turf_id ||
                              dataWatch?.events?.[i]?.turf_id ||
                              '',
                    coach_id:
                        dataWatch?.events?.[i]?.coach_id ||
                        dataWatch?.coach_id ||
                        '',
                });
            }

            return events;
        };

        if (
            dataWatch.start_date_time &&
            dataWatch.end_date_time &&
            dataWatch.recurrence &&
            dataWatch.numberOfEvents
        ) {
            const generatedEvents = generateEventDates(
                dataWatch.start_date_time,
                dataWatch.end_date_time,
                dataWatch.recurrence,
                dataWatch.numberOfEvents,
            );
            setEvents(generatedEvents);
        }
    }, [
        dataWatch.start_date_time,
        dataWatch.end_date_time,
        dataWatch.recurrence,
        dataWatch.numberOfEvents,
    ]);
    function combineDateAndTime(datePart: Date, timePart: Date) {
        const combinedDate = new Date(
            datePart.getFullYear(),
            datePart.getMonth(),
            datePart.getDate(),
            timePart.getHours(),
            timePart.getMinutes(),
            timePart.getSeconds(),
            timePart.getMilliseconds(),
        );
        return combinedDate;
    }

    const handleCreateMatchReservation = async () => {
        await createMatchSubscription({
            variables: {
                input: {
                    estimated_events_count: events.length,
                    type: 'ACADEMY_GROUP',
                    events: events.map((event: Event) => {
                        const endDate = new Date(event.end_date_time);
                        const startDate = new Date(event.start_date_time);
                        const CombitedDate = combineDateAndTime(
                            startDate,
                            endDate,
                        );
                        startDate.getTime > endDate.getTime &&
                            CombitedDate.setDate(CombitedDate.getDate() + 1);

                        return {
                            start_date_time: startDate,
                            end_date_time: combineDateAndTime(
                                startDate,
                                CombitedDate,
                            ),
                            turf_id: event.turf_id,
                            coach_id: event.coach_id,
                        };
                    }),
                    academy_group_id: academyGroupId,
                },
            },
            onCompleted: () => {
                handleClose?.();
                toast.success(t('Success'));
                refetch();
                methods.reset();
            },
            onError: (error) => {
                handleClose?.();
                methods.reset();
                getErrorMessage(error);
            },
        });
    };

    const handleEventChange = (
        index: number,
        field: string,
        value: string | Date,
    ) => {
        const updatedEvents = [...events];
        updatedEvents[index] = {
            ...updatedEvents[index],
            [field]: value.toString(),
        };
        setEvents(updatedEvents);
    };

    return (
        <FormProvider {...methods}>
            <Paper
                sx={{
                    gap: 2,
                    margin: 'auto',
                    justifyContent: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Row alignContent="center" justifyContent="start">
                    <Typography variant="h5" component="h1">
                        {t('AddEvent')}
                    </Typography>
                </Row>
                <Column>
                    <Select
                        data={data?.coaches?.data || []}
                        getOptionLabel={(item) =>
                            item?.employee
                                ? `${item.employee.first_name} ${item.employee.last_name}`
                                : item?.optional_name || ''
                        }
                        getOptionValue={(item) =>
                            item?.stadium_employment_id || ''
                        }
                        name="coach_id"
                        label={t('Coach')}
                        size="small"
                        variant="outlined"
                    />
                </Column>

                <Row gap={1}>
                    <Select
                        data={['daily', 'weekly', 'monthly']}
                        getOptionLabel={(item) => item}
                        getOptionValue={(item) => item}
                        name="recurrence"
                        label={t('Recurrence')}
                        variant="outlined"
                        size="small"
                    />
                    <Input
                        name="numberOfEvents"
                        type="number"
                        size="small"
                        variant="outlined"
                        label={t('NumberOfEvents')}
                        min={1}
                    />
                </Row>
                <Row gap={1}>
                    <DatePicker
                        label={t('StartDateTime')}
                        name="start_date_time"
                        minutesStep={15}
                        size="small"
                        maxDateTime={
                            dataWatch?.end_date_time
                                ? new Date(dataWatch?.end_date_time)
                                : undefined
                        }
                        rules={{ required: 'requiredField' }}
                        variant="outlined"
                    />
                </Row>
                <Row gap={1}>
                    <TimePicker
                        label={t('StartTime')}
                        name="start_date_time"
                        minutesStep={15}
                        size="small"
                        rules={{ required: 'requiredField' }}
                        variant="outlined"
                    />
                    <TimePicker
                        label={t('EndTime')}
                        name="end_date_time"
                        size="small"
                        minutesStep={15}
                        rules={{ required: 'requiredField' }}
                        variant="outlined"
                    />
                </Row>
                <Select
                    name="turf"
                    // value={event.turf_id}
                    data={User?.currentStadium?.turfs?.data || []}
                    getOptionLabel={(item) => item.name}
                    getOptionValue={(item) => item.turf_id}
                    label={t('Turf')}
                    size="small"
                    variant="outlined"
                    // onChange={(e) =>
                    //     handleEventChange(index, 'turf_id', e.target.value)
                    // }
                />
                {+(dataWatch?.numberOfEvents || 0) > 1 &&
                    dataWatch.start_date_time &&
                    dataWatch.end_date_time && (
                        <Paper
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '15px',
                            }}
                        >
                            {events.map((event: Event, index: number) => (
                                <Column key={index} gap={1}>
                                    <DatePicker
                                        label={t('Date')}
                                        name="start_date_time"
                                        minutesStep={15}
                                        value={new Date(event.start_date_time)}
                                        onChange={(e) =>
                                            handleEventChange(
                                                index,
                                                'start_date_time',
                                                e,
                                            )
                                        }
                                        variant="outlined"
                                    />
                                    <Row key={index} gap={1}>
                                        <Select
                                            name={`events[${index}].turf_id`}
                                            value={event.turf_id}
                                            data={
                                                User?.currentStadium?.turfs
                                                    ?.data || []
                                            }
                                            getOptionLabel={(item) => item.name}
                                            getOptionValue={(item) =>
                                                item.turf_id
                                            }
                                            label={t('Turf')}
                                            size="small"
                                            variant="outlined"
                                            onChange={(e) =>
                                                handleEventChange(
                                                    index,
                                                    'turf_id',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        <Select
                                            name={`events[${index}].coach_id`}
                                            value={event.coach_id}
                                            data={data?.coaches?.data || []}
                                            getOptionLabel={(item) =>
                                                item?.employee
                                                    ? `${item.employee.first_name} ${item.employee.last_name}`
                                                    : item?.optional_name || ''
                                            }
                                            getOptionValue={(item) =>
                                                item?.stadium_employment_id ||
                                                ''
                                            }
                                            label={t('Coach')}
                                            size="small"
                                            variant="outlined"
                                            onChange={(e) =>
                                                handleEventChange(
                                                    index,
                                                    'coach_id',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        <TimePicker
                                            name={`events[${index}].start_date_time`}
                                            value={
                                                new Date(event?.start_date_time)
                                            }
                                            label={t('StartTime')}
                                            onChange={(
                                                newValue: Date | string,
                                            ) =>
                                                handleEventChange(
                                                    index,
                                                    'start_date_time',
                                                    newValue,
                                                )
                                            }
                                            size="small"
                                            variant="outlined"
                                        />
                                        <TimePicker
                                            name={`events[${index}].end_date_time`}
                                            value={
                                                new Date(event?.end_date_time)
                                            }
                                            label={t('EndTime')}
                                            onChange={(
                                                newValue: Date | string,
                                            ) =>
                                                handleEventChange(
                                                    index,
                                                    'end_date_time',
                                                    newValue,
                                                )
                                            }
                                            size="small"
                                            variant="outlined"
                                        />
                                    </Row>
                                </Column>
                            ))}
                        </Paper>
                    )}
                <Row gap={1} justifyContent="space-between ">
                    <Button
                        onClick={() => methods.reset()}
                        width="100%"
                        type="reset"
                        variant="outlined"
                    >
                        {t('Cancel')}
                    </Button>
                    <Button
                        type="submit"
                        width="100%"
                        loading={loading}
                        onClick={handleSubmit(handleCreateMatchReservation)}
                        variant="contained"
                    >
                        {t('Submit')}
                    </Button>
                </Row>
            </Paper>
        </FormProvider>
    );
};
