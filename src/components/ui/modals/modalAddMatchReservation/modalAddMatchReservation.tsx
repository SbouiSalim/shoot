import { useEffect, useState } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Backdrop, Fade, Modal, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import DialogContent from '@mui/material/DialogContent';

import { Container, CustomDialogTitle } from './styles';

import { FormProps, ModalConfirmationProps } from './types';

import ArrowEvent from '@/Assets/Svg/ArrowEvent';
import { DateTimePicker } from '@/components/Commons/DateTimePicker';
import { useCreateStadiumEventMutation } from '@/graphql/types';
import { formatNumber, getErrorMessage } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';

import {
    Button,
    Column,
    Form,
    Input,
    InputPhone,
    Row,
    Select,
} from '../../../Commons';

import { toast } from 'sonner';

export const ModalAddMatchReservation = (props: ModalConfirmationProps) => {
    const { textButton, open, handleClose, refetch } = props;
    const { User } = useAuth();
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const { t } = useTranslation('MatchReservation');
    const { theme } = useTheme();
    const methods = useForm<FormProps>({
        defaultValues: {
            turf: User?.currentStadium?.turfs?.data?.[0]?.turf_id,
            amount_to_pay: User?.currentStadium?.turfs?.data?.[0]?.price,
            discount: '',
            name: '',
            paid_amount: '',
            amountWithoutDiscount:
                User?.currentStadium?.turfs?.data?.[0]?.price,
        },
    });

    const dataWatch = useWatch({ control: methods.control });
    const [createMatchReservation, { loading }] =
        useCreateStadiumEventMutation();

    const handleCreateMatchReservation = async (data: FormProps) => {
        await createMatchReservation({
            variables: {
                input: {
                    name: data.name || undefined,
                    payment_method: 'CASH',
                    turf_id: data?.turf,
                    stadium_event_type: 'MATCH_RESERVATION',
                    start_date_time: new Date(startDate),
                    end_date_time: new Date(endDate),
                    amount_to_pay: formatNumber(data.amount_to_pay),
                    paid_amount: formatNumber(data.paid_amount),
                    client_optional_name: `${data.firstName} ${data.lastName}`,
                    client_optional_phone: data.phoneNumber,
                },
            },
            onCompleted: () => {
                methods.reset();
                setStartDate('');
                setEndDate('');
                toast.success(t('SuccessMessage'));
                handleClose?.();
                refetch();
            },
            onError: (error) => {
                handleClose?.();
                methods.reset();
                getErrorMessage(error);
            },
        });
    };
    useEffect(() => {
        if (startDate) {
            const startDateTime = new Date(startDate);
            const sessionDuration =
                User?.currentStadium?.session_duration_in_seconds ?? 5400;
            const calculatedEndDateTime = new Date(
                startDateTime.getTime() + sessionDuration * 1000,
            );
            if (
                !endDate ||
                new Date(endDate).getTime() !== calculatedEndDateTime.getTime()
            ) {
                setEndDate(calculatedEndDateTime.toISOString());
            }
        }
    }, [startDate, User?.currentStadium?.session_duration_in_seconds]);

    return (
        <Form methods={methods}>
            <Modal
                open={open}
                onClose={() => {
                    handleClose?.();
                    methods.reset();
                }}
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
                            {t('AddMatchReservation')}
                        </CustomDialogTitle>
                        <DialogContent>
                            <Column gap={1}>
                                <Row>
                                    <Input
                                        name="name"
                                        type="text"
                                        variant="filled"
                                        label={t('NameReservation')}
                                        autoFocus
                                        size="small"
                                        minLength={1}
                                    />
                                </Row>
                                {User?.currentStadium?.turfs &&
                                    User?.currentStadium?.turfs.data?.length >
                                        1 && (
                                        <Row>
                                            <Select
                                                data={
                                                    User?.currentStadium?.turfs.data.map(
                                                        (item) => {
                                                            return {
                                                                label: item.name,
                                                                value: item.turf_id,
                                                            };
                                                        },
                                                    ) || []
                                                }
                                                getOptionLabel={(item) =>
                                                    item.label
                                                }
                                                getOptionValue={(item) =>
                                                    item.value
                                                }
                                                name="turf"
                                                sx={{
                                                    ' & fieldset.MuiOutlinedInput-notchedOutline':
                                                        {
                                                            border: '1px solid #343434',
                                                        },
                                                }}
                                                variant="filled"
                                                size="small"
                                            ></Select>
                                        </Row>
                                    )}
                                <Row gap={1}>
                                    <DateTimePicker
                                        label={t('StartDateTime')}
                                        name="startDate"
                                        value={new Date(startDate)}
                                        onChange={(date) => {
                                            setStartDate(
                                                date?.toISOString() || '',
                                            );
                                        }}
                                        rules={{
                                            required: t('RequiredField'),
                                        }}
                                        variant="filled"
                                        size="small"
                                    />
                                    <DateTimePicker
                                        label={t('EndDateTime')}
                                        name="endDate"
                                        value={new Date(endDate)}
                                        onChange={(date) => {
                                            setEndDate(
                                                date?.toISOString() || '',
                                            );
                                        }}
                                        rules={{
                                            required:
                                                !endDate && t('RequiredField'),
                                            validate: (date) => {
                                                if (
                                                    new Date(date) <=
                                                    new Date(startDate)
                                                ) {
                                                    return t(
                                                        'EndDateMustBeGreaterThanStartDate',
                                                    );
                                                }
                                                return true;
                                            },
                                        }}
                                        variant="filled"
                                        size="small"
                                    />
                                </Row>
                                <Row gap={1}>
                                    {/* <Input
                                            variant="filled"
                                            name="amountWithoutDiscount"
                                            size="small"
                                            label={t('Amount')}
                                            type="number"
                                            endAdornment="TND"
                                        /> */}
                                    <Input
                                        type="number"
                                        variant="filled"
                                        name="amount_to_pay"
                                        size="small"
                                        label={t('AmountToPay')}
                                        endAdornment="TND"
                                        rules={{
                                            validate: (value: string) => {
                                                return (
                                                    Number(value) <=
                                                        Number(
                                                            dataWatch.amountWithoutDiscount,
                                                        ) ||
                                                    t(
                                                        'AmountToPayLessThanAmountWithoutDiscount',
                                                    )
                                                );
                                            },
                                        }}
                                        min={0}
                                    />
                                    <Input
                                        variant="filled"
                                        name="paid_amount"
                                        type="number"
                                        size="small"
                                        label={t('PaidAmount')}
                                        endAdornment="TND"
                                        min={0}
                                        rules={{
                                            validate: (value: string) => {
                                                return (
                                                    Number(value) <=
                                                        Number(
                                                            dataWatch.amount_to_pay,
                                                        ) ||
                                                    t(
                                                        'PaidAmountLessThanAmountWithoutDiscount',
                                                    )
                                                );
                                            },
                                        }}
                                    />
                                </Row>
                                <Row gap={2}>
                                    <Input
                                        name="firstName"
                                        label={t('FirstName')}
                                        variant="filled"
                                        size="small"
                                        minLength={1}
                                    />
                                    <Input
                                        name="lastName"
                                        label={t('LastName')}
                                        variant="filled"
                                        size="small"
                                        minLength={1}
                                    />
                                </Row>
                                <Row>
                                    <InputPhone
                                        size="small"
                                        name="phoneNumber"
                                        label={t('PhoneNumber')}
                                        required
                                    />
                                </Row>
                                <Row
                                    justifyContent="space-between"
                                    justifyItems="center"
                                    alignItems="center"
                                >
                                    {startDate && endDate ? (
                                        <>
                                            <Typography
                                                color={
                                                    theme.palette.text.primary
                                                }
                                                variant="subtitle1"
                                            >
                                                {new Date(
                                                    startDate,
                                                ).toLocaleTimeString([], {
                                                    hour: 'numeric',
                                                    minute: '2-digit',
                                                })}
                                            </Typography>
                                            <ArrowEvent />
                                            <Typography
                                                color={
                                                    theme.palette.text.primary
                                                }
                                                variant="subtitle1"
                                            >
                                                {new Date(
                                                    endDate,
                                                ).toLocaleTimeString([], {
                                                    hour: 'numeric',
                                                    minute: '2-digit',
                                                })}
                                            </Typography>
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                </Row>
                                {startDate && endDate ? (
                                    <Typography
                                        color={
                                            theme.palette.mode === 'dark'
                                                ? '#BCBABA'
                                                : '#6E6E6E '
                                        }
                                        variant="subtitle2"
                                    >
                                        {new Date(startDate).toLocaleDateString(
                                            [],
                                            {
                                                weekday: 'long',
                                                month: 'long',
                                                day: 'numeric',
                                                year: 'numeric',
                                            },
                                        )}
                                    </Typography>
                                ) : null}
                            </Column>
                        </DialogContent>
                        <Box
                            display="flex"
                            justifyContent="center"
                            padding={2}
                            gap={2}
                        >
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={methods.handleSubmit(
                                    handleCreateMatchReservation,
                                )}
                                type="submit"
                                loading={loading}
                            >
                                {textButton}
                            </Button>
                        </Box>
                    </Container>
                </Fade>
            </Modal>
        </Form>
    );
};
