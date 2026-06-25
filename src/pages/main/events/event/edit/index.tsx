import { useForm } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import { Box, Typography } from '@mui/material';

import { Button, Column, Form, Row } from '@/components';
import { DateTimePicker } from '@/components/Commons/DateTimePicker';
import {
    useMyStadiumEventQuery,
    useUpdateStadiumEventMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { toast } from 'sonner';

const EditEventDates = ({ refetch }: { refetch: () => void }) => {
    const { t } = useTranslation('Events');
    const { id } = useParams();
    const [updateDates] = useUpdateStadiumEventMutation();

    const methods = useForm<{
        start_date_time: Date | string;
        end_date_time: Date | string;
    }>({
        defaultValues: {
            start_date_time: '',
            end_date_time: '',
        },
    });
    const { data } = useMyStadiumEventQuery({
        variables: { uniqueInput: { id: id || '' } },
        onCompleted: (res) => {
            methods.reset({
                end_date_time: new Date(
                    res.myStadiumEvent?.end_date_time || '',
                ),
                start_date_time: new Date(
                    res.myStadiumEvent?.start_date_time || '',
                ),
            });
        },
        onError: (error) => getErrorMessage(error),
    });

    const onUpdateDates = async (form: {
        start_date_time: Date | string;
        end_date_time: Date | string;
    }) => {
        await updateDates({
            variables: {
                updateStadiumEventInput: {
                    stadium_event_id: id || '',
                    start_date_time: new Date(form.start_date_time),
                    end_date_time: new Date(form.end_date_time),
                },
            },
            onCompleted: () => {
                toast.success(t('DatesUpdatedSuccessfully'));
                refetch();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };

    return (
        <Form methods={methods} onSubmit={onUpdateDates}>
            <Box>
                <Typography variant="h6" mb={2}>
                    {t('EditEventDates')}
                </Typography>
                <Column gap={2} alignItems="start" mb={2}>
                    <Row gap={2} alignItems="center">
                        <DateTimePicker
                            label={t('StartDateTime')}
                            name="start_date_time"
                            size="small"
                        />
                        <DateTimePicker
                            label={t('EndDateTime')}
                            name="end_date_time"
                            size="small"
                        />
                    </Row>
                    <Row gap={2}>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                        >
                            {t('Update')}
                        </Button>
                        <Button
                            type="button"
                            variant="outlined"
                            color="error"
                            onClick={() => {
                                methods?.reset({
                                    end_date_time: new Date(
                                        data?.myStadiumEvent?.end_date_time ||
                                            '',
                                    ),
                                    start_date_time: new Date(
                                        data?.myStadiumEvent?.start_date_time ||
                                            '',
                                    ),
                                });
                            }}
                        >
                            {t('Cancel')}
                        </Button>
                    </Row>
                </Column>
            </Box>
        </Form>
    );
};

export default EditEventDates;
