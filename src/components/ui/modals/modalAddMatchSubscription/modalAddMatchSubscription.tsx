import { useEffect, useState } from 'react';

import { FormProvider, useForm, useWatch } from 'react-hook-form';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Backdrop, Fade, Modal, Paper, Typography } from '@mui/material';
import DialogContent from '@mui/material/DialogContent';

import { Container, CustomDialogTitle } from './styles';

import { Event, FormProps, ModalConfirmationProps } from './types';

import { useCreateStadiumEventWithGroupMutation } from '@/graphql/types';
import { formatNumber, getErrorMessage } from '@/helpers';
import { useAuth, useTranslation } from '@/hooks';

import {
    Button,
    Column,
    DatePicker,
    Input,
    InputPhone,
    Row,
    Select,
    TimePicker,
} from '../../../Commons';

import { toast } from 'sonner';

export const ModalAddMatchSubscription = (props: ModalConfirmationProps) => {
    const { textButton, open, handleClose, refetch, loading } = props;
    const { User } = useAuth();
    const { t } = useTranslation('addSubscription');
    const [createMatchSubscription] = useCreateStadiumEventWithGroupMutation();

    const methods = useForm<FormProps>({
        defaultValues: {
            recurrence: 'weekly',
            numberOfEvents: 1,
            customPrice: User?.currentStadium?.turfs?.data?.[0]?.price || 0,
            turf: User?.currentStadium?.turfs?.data?.[0]?.turf_id || '',
            start_date_time: '',
            end_date_time: '',
            amount_to_pay: '',
            discount: '',
            name: '',
            paid_amount: '',
            phoneNumber: '',
            amountWithoutDiscount:
                User?.currentStadium?.turfs?.data?.[0]?.price,
            title: '',
        },
    });

    const { control, handleSubmit, setValue } = methods;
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
                    start_date_time: eventStartDate.toString(),
                    end_date_time: eventEndDate.toString(),
                    turf_id:
                        User?.currentStadium?.turfs.data?.[0].turf_id ||
                        dataWatch?.events?.[i]?.turf_id ||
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

    useEffect(() => {
        if (dataWatch.customPrice && dataWatch.numberOfEvents) {
            setValue(
                'amount_to_pay',
                (dataWatch.customPrice * dataWatch.numberOfEvents).toString(),
            );
        }
    }, [dataWatch.customPrice, dataWatch.numberOfEvents, setValue]);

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

    const handleCreateMatchReservation = async (data: FormProps) => {
        await createMatchSubscription({
            variables: {
                input: {
                    payment_method: 'CASH',
                    amount_to_pay: formatNumber(data.amount_to_pay),
                    title: data.title || undefined,
                    client_optional_name: data.name,
                    amount_to_pay_without_discount: formatNumber(
                        data.amountWithoutDiscount,
                    ),
                    paid_amount: formatNumber(data.paid_amount),
                    estimated_events_count: events.length,
                    type: 'SUBSCRIPTION',
                    client_optional_phone: data.phoneNumber,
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
                        };
                    }),
                },
            },
            onCompleted: () => {
                toast.success(t('Success'));
                refetch();
                methods.reset();
                handleClose?.();
            },
            onError: (error) => {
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
            <Modal
                open={open}
                onClose={handleClose}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                aria-labelledby="keep-mounted-modal-title"
                aria-describedby="keep-mounted-modal-description"
            >
                <Fade in={open}>
                    <Container>
                        <Button
                            variant="pill"
                            onClick={handleClose}
                            startIcon={<ArrowBackRoundedIcon />}
                        >
                            {t('Back')}
                        </Button>
                        <CustomDialogTitle>
                            {t('AddEventGroup')}
                        </CustomDialogTitle>
                        <DialogContent>
                            <Column gap={1}>
                                <Input
                                    name="title"
                                    type="text"
                                    variant="filled"
                                    size="small"
                                    label={t('ReservationTitle')}
                                    autoFocus
                                />
                                <Row gap={1}>
                                    <Input
                                        size="small"
                                        name="name"
                                        label={t('ClientName')}
                                        variant="filled"
                                        required
                                    />
                                    <InputPhone
                                        size="small"
                                        name="phoneNumber"
                                        label={t('PhoneNumber')}
                                        required
                                    />
                                </Row>
                                <Row gap={1}>
                                    <Select
                                        data={['daily', 'weekly', 'monthly']}
                                        getOptionLabel={(item) => item}
                                        getOptionValue={(item) => item}
                                        name="recurrence"
                                        label={t('Recurrence')}
                                        variant="filled"
                                        size="small"
                                    />
                                    <Input
                                        name="numberOfEvents"
                                        type="number"
                                        size="small"
                                        variant="filled"
                                        label={t('NumberOfEvents')}
                                        min={1}
                                    />
                                    <Input
                                        name="customPrice"
                                        type="number"
                                        size="small"
                                        variant="filled"
                                        label={t('CustomPrice')}
                                        endAdornment="TND"
                                        min={1}
                                    />
                                </Row>
                                <Row gap={1}>
                                    <DatePicker
                                        label={t('StartDateTime')}
                                        name="start_date_time"
                                        minutesStep={15}
                                        size="small"
                                        // minDateTime={new Date()}
                                        maxDateTime={
                                            dataWatch?.end_date_time
                                                ? new Date(
                                                      dataWatch?.end_date_time,
                                                  )
                                                : undefined
                                        }
                                        rules={{ required: 'requiredField' }}
                                        variant="filled"
                                    />
                                </Row>
                                <Row gap={1}>
                                    <TimePicker
                                        label={t('StartTime')}
                                        name="start_date_time"
                                        minutesStep={15}
                                        size="small"
                                        rules={{ required: 'requiredField' }}
                                        variant="filled"
                                    />
                                    <TimePicker
                                        label={t('EndTime')}
                                        name="end_date_time"
                                        size="small"
                                        minutesStep={15}
                                        rules={{ required: 'requiredField' }}
                                        variant="filled"
                                    />
                                </Row>
                                {+(dataWatch?.numberOfEvents || 0) > 0 &&
                                    dataWatch.start_date_time &&
                                    dataWatch.end_date_time && (
                                        <Paper
                                            sx={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '15px',
                                            }}
                                        >
                                            {events.map(
                                                (
                                                    event: Event,
                                                    index: number,
                                                ) => (
                                                    <Column
                                                        key={index}
                                                        gap="3px"
                                                    >
                                                        <DatePicker
                                                            label={t('Date')}
                                                            name="start_date_time"
                                                            minutesStep={15}
                                                            // size="small"
                                                            // minDateTime={
                                                            //     new Date()
                                                            // }
                                                            value={
                                                                new Date(
                                                                    event.start_date_time,
                                                                )
                                                            }
                                                            onChange={(e) =>
                                                                handleEventChange(
                                                                    index,
                                                                    'start_date_time',
                                                                    e,
                                                                )
                                                            }
                                                            variant="filled"
                                                        />
                                                        <Row
                                                            key={index}
                                                            gap={1}
                                                        >
                                                            <Select
                                                                name={`events[${index}].turf_id`}
                                                                value={
                                                                    event.turf_id
                                                                }
                                                                data={
                                                                    User
                                                                        ?.currentStadium
                                                                        ?.turfs
                                                                        ?.data ||
                                                                    []
                                                                }
                                                                getOptionLabel={(
                                                                    item,
                                                                ) => item.name}
                                                                getOptionValue={(
                                                                    item,
                                                                ) =>
                                                                    item.turf_id
                                                                }
                                                                label={t(
                                                                    'Turf',
                                                                )}
                                                                size="small"
                                                                variant="filled"
                                                                onChange={(
                                                                    value,
                                                                ) =>
                                                                    handleEventChange(
                                                                        index,
                                                                        'turf_id',
                                                                        value,
                                                                    )
                                                                }
                                                            />
                                                            <TimePicker
                                                                name={`events[${index}].start_date_time`}
                                                                value={
                                                                    new Date(
                                                                        event?.start_date_time,
                                                                    )
                                                                }
                                                                label={t(
                                                                    'StartTime',
                                                                )}
                                                                onChange={(
                                                                    newValue:
                                                                        | Date
                                                                        | string,
                                                                ) =>
                                                                    handleEventChange(
                                                                        index,
                                                                        'start_date_time',
                                                                        newValue,
                                                                    )
                                                                }
                                                                size="small"
                                                                variant="filled"
                                                            />
                                                            <TimePicker
                                                                name={`events[${index}].end_date_time`}
                                                                value={
                                                                    new Date(
                                                                        event?.end_date_time,
                                                                    )
                                                                }
                                                                label={t(
                                                                    'EndTime',
                                                                )}
                                                                onChange={(
                                                                    newValue:
                                                                        | Date
                                                                        | string,
                                                                ) =>
                                                                    handleEventChange(
                                                                        index,
                                                                        'end_date_time',
                                                                        newValue,
                                                                    )
                                                                }
                                                                size="small"
                                                                variant="filled"
                                                            />
                                                        </Row>
                                                    </Column>
                                                ),
                                            )}
                                        </Paper>
                                    )}
                                <Row gap={1} px={1}>
                                    <Typography>
                                        {t('AmountToPayWithoutDiscount')}
                                    </Typography>
                                    <Typography>
                                        {(User?.currentStadium?.turfs?.data?.[0]
                                            ?.price || 1) * events.length}{' '}
                                        TND
                                    </Typography>
                                </Row>
                                <Row gap={1}>
                                    <Input
                                        name="amount_to_pay"
                                        type="number"
                                        size="small"
                                        variant="filled"
                                        label={t('AmountToPay')}
                                        endAdornment="TND"
                                        min={1}
                                    />
                                    <Input
                                        name="paid_amount"
                                        type="number"
                                        size="small"
                                        variant="filled"
                                        // required
                                        label={t('PaidAmount')}
                                        endAdornment="TND"
                                        // min={1}
                                    />
                                </Row>
                                <Button
                                    loading={loading}
                                    onClick={handleSubmit(
                                        handleCreateMatchReservation,
                                    )}
                                    // style={{ width: '100%', height: 30 }}
                                >
                                    {textButton}
                                </Button>
                            </Column>
                        </DialogContent>
                    </Container>
                </Fade>
            </Modal>
        </FormProvider>
    );
};
