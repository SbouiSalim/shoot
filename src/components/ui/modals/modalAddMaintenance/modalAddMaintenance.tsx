import { useForm } from 'react-hook-form';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Backdrop, Fade, Modal, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import DialogContent from '@mui/material/DialogContent';

import { Container, CustomDialogTitle } from './styles';

import { FormPropsMaintenance, ModalConfirmationProps } from './types';

import ArrowEvent from '@/Assets/Svg/ArrowEvent';
import { DateTimePicker } from '@/components/Commons/DateTimePicker';
import { useCreateStadiumEventMutation } from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useAuth, useTheme, useTranslation } from '@/hooks';

import { Button, Column, Form, Input, Row, Select } from '../../../Commons';

import { toast } from 'sonner';

export const ModalAddMaintenance = (props: ModalConfirmationProps) => {
    const { textButton, open, handleClose, refetch } = props;
    const { User } = useAuth();
    const { t } = useTranslation('Maintenance'); // Assuming 'Maintenance' is the namespace for translation
    const { theme } = useTheme();
    const methods = useForm<FormPropsMaintenance>({
        defaultValues: {
            turf: User?.currentStadium?.turfs?.data?.[0]?.turf_id,
            start_date_time: '',
            end_date_time: '',
        },
    });
    const [createMaintenanceEvent, { loading }] =
        useCreateStadiumEventMutation();

    const handleCreateMaintenanceEvent = async (data: FormPropsMaintenance) => {
        await createMaintenanceEvent({
            variables: {
                input: {
                    payment_method: 'CASH',
                    name: data.name,
                    turf_id: data?.turf,
                    stadium_event_type: 'MAINTENANCE',
                    start_date_time: new Date(data.start_date_time),
                    end_date_time: new Date(data.end_date_time),
                    description: data.description,
                },
            },
            onCompleted: () => {
                methods.reset();
                handleClose?.();
                toast.success(t('Success'));
                refetch();
            },
            onError: (error) => {
                methods.reset();
                handleClose?.();
                getErrorMessage(error);
            },
        });
    };

    return (
        <Form methods={methods}>
            <Modal
                open={open}
                onClose={() => {
                    methods.reset();
                    handleClose?.();
                }}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                aria-labelledby="keep-mounted-modal-title"
                aria-describedby="keep-mounted-modal-description"
            >
                <Fade in={open}>
                    <Container>
                        <Button
                            onClick={() => {
                                methods.reset();
                                handleClose?.();
                            }}
                            variant="pill"
                            startIcon={<ArrowBackRoundedIcon />}
                        >
                            {t('Back')}
                        </Button>
                        <CustomDialogTitle>
                            {t('AddMaintenanceEvent')}
                        </CustomDialogTitle>
                        <DialogContent>
                            <Column gap={1}>
                                <Row>
                                    <Input
                                        name="name"
                                        type="text"
                                        variant="filled"
                                        label={t('Name')}
                                        size="small"
                                        minLength={1}
                                    />
                                </Row>
                                <Row>
                                    <Input
                                        name="description"
                                        type="text"
                                        variant="filled"
                                        label={t('Description')}
                                        multiline
                                        rows={3}
                                        size="small"
                                        minLength={3}
                                    />
                                </Row>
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
                                        getOptionLabel={(item) => item.label}
                                        getOptionValue={(item) => item.value}
                                        name="turf"
                                        sx={{
                                            ' & fieldset.MuiOutlinedInput-notchedOutline':
                                                {
                                                    border: '1px solid #343434',
                                                },
                                        }}
                                        variant="filled"
                                        label={t('Turf')}
                                        size="small"
                                    />
                                </Row>
                                <Row gap={1}>
                                    <DateTimePicker
                                        label={t('StartDateTime')}
                                        name="start_date_time"
                                        rules={{
                                            required: t('RequiredField'),
                                        }}
                                        variant="filled"
                                        size="small"
                                    />
                                    <DateTimePicker
                                        label={t('EndDateTime')}
                                        name="end_date_time"
                                        rules={{
                                            required: t('RequiredField'),
                                            validate: (value) => {
                                                const startDate =
                                                    methods.getValues(
                                                        'start_date_time',
                                                    );
                                                if (!startDate) return true;
                                                return (
                                                    new Date(value) >
                                                        new Date(startDate) ||
                                                    t('MustBeAfterStartDate')
                                                );
                                            },
                                        }}
                                        variant="filled"
                                        size="small"
                                    />
                                </Row>

                                <Row
                                    justifyContent="space-between"
                                    justifyItems="center"
                                    alignItems="center"
                                >
                                    {methods.watch('start_date_time') &&
                                    methods.watch('end_date_time') ? (
                                        <>
                                            <Typography
                                                color={
                                                    theme.palette.text.primary
                                                }
                                                variant="subtitle1"
                                            >
                                                {new Date(
                                                    methods.watch(
                                                        'start_date_time',
                                                    ),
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
                                                    methods.watch(
                                                        'end_date_time',
                                                    ),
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
                                {methods.watch('start_date_time') &&
                                methods.watch('end_date_time') ? (
                                    <Typography
                                        color={
                                            theme.palette.mode === 'dark'
                                                ? '#BCBABA'
                                                : '#6E6E6E '
                                        }
                                        variant="subtitle2"
                                    >
                                        {new Date(
                                            methods.watch('start_date_time'),
                                        ).toLocaleDateString([], {
                                            weekday: 'long',
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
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
                                    handleCreateMaintenanceEvent,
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
