import { SubmitHandler, useForm } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import { Typography } from '@mui/material';

import { BoxDetailsEvent, TypographyTitle } from './styles';

import { FormProps } from './types';

import { BackButton, Button, Column, Form, Row, Select } from '@/components';
import {
    useMyStadiumEventQuery,
    useUpdateStadiumEventStatusMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';

import { Attendances } from './attendances';
import EditEventDates from './edit/index';
import { Transaction } from './transactions';

import { StadiumEventType } from '../list/types';

import { toast } from 'sonner';

const Event = () => {
    const { id } = useParams();
    const { t } = useTranslation('Events');
    const [updateStatus] = useUpdateStadiumEventStatusMutation();

    const { page = 1, limit = 10, query } = useQueryParams();

    const { data, refetch, loading } = useMyStadiumEventQuery({
        variables: {
            uniqueInput: { id: id || '' },
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            academyEventAttendanceFindOptionsInput: {
                searchOption: {
                    value: query || '',
                    fields: ['participant_name'],
                },
            },
        },
        onCompleted: (res) => {
            if (res.myStadiumEvent?.approval_status) {
                methods?.setValue(
                    'status',
                    res?.myStadiumEvent?.approval_status,
                );
            }
        },
        onError: (error) => getErrorMessage(error),
    });

    const methods = useForm<FormProps>({
        defaultValues: { status: data?.myStadiumEvent?.approval_status },
    });

    const onSubmitStatus: SubmitHandler<FormProps> = async (formData) => {
        await updateStatus({
            variables: {
                updateStadiumEventStatusInput: {
                    stadium_event_id: id || '',
                    status: formData.status,
                },
            },
            onCompleted: () => {
                toast.success(t('StatusUpdatedSuccessfully'));
                methods.reset();
                refetch();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };

    return (
        <Column gap={2}>
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
                <Typography variant="h3" fontWeight="bold">
                    {t('EventDetails')}
                </Typography>
                <Form methods={methods} onSubmit={onSubmitStatus} Row>
                    <Row sx={{ gap: 2 }} display="flex" alignItems={'center'}>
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
                        />
                        <Button variant="contained" type="submit">
                            {t('Update')}
                        </Button>
                    </Row>
                </Form>
            </Row>
            <Row wrap gap={2}>
                <BoxDetailsEvent sx={{ flex: 1 }}>
                    <Row gap={1} alignItems="center">
                        <TypographyTitle>
                            {t('StadiumEventType')}:
                        </TypographyTitle>
                        <Typography variant="body2">
                            {data?.myStadiumEvent?.stadium_event_type &&
                                t(data?.myStadiumEvent?.stadium_event_type)}
                        </Typography>
                    </Row>
                    {data?.myStadiumEvent?.stadium_event_type ===
                        StadiumEventType.ACADEMY_SESSION && (
                        <>
                            <Row gap={1} alignItems="center">
                                <TypographyTitle>{t('Coach')}:</TypographyTitle>
                                <Typography variant="body2">
                                    {data?.myStadiumEvent?.coach?.employee
                                        ? `${data.myStadiumEvent.coach.employee.first_name} ${data.myStadiumEvent.coach.employee.last_name}`
                                        : data?.myStadiumEvent?.coach
                                              ?.optional_name || '-'}
                                </Typography>
                            </Row>
                        </>
                    )}
                    {data?.myStadiumEvent?.stadium_event_type !==
                        StadiumEventType.ACADEMY_SESSION && (
                        <>
                            <Row gap={1} alignItems="center">
                                <TypographyTitle>{t('Name')}:</TypographyTitle>
                                <Typography variant="body2">
                                    {data?.myStadiumEvent?.name}
                                </Typography>
                            </Row>
                            <Row gap={1} alignItems="center">
                                <TypographyTitle>
                                    {t('TotalAmount')}:
                                </TypographyTitle>
                                <Typography variant="body2">
                                    {data?.myStadiumEvent?.amount_to_pay} TND
                                </Typography>
                            </Row>
                            <Row gap={1} alignItems="center">
                                <TypographyTitle>
                                    {t('RemainingAmount')}:
                                </TypographyTitle>
                                <Typography variant="body2">
                                    {(data?.myStadiumEvent?.amount_to_pay ??
                                        0) -
                                        (data?.myStadiumEvent?.paid_amount ??
                                            0)}
                                    TND
                                </Typography>
                            </Row>
                        </>
                    )}
                    <Row gap={1} alignItems="center">
                        <EditEventDates refetch={refetch} />
                    </Row>
                </BoxDetailsEvent>
                {data?.myStadiumEvent?.stadium_event_type ===
                    StadiumEventType.MATCH_RESERVATION && (
                    <Column flex={1}>
                        <Transaction
                            remainingAmount={
                                (data?.myStadiumEvent?.amount_to_pay ?? 0) -
                                (data?.myStadiumEvent?.paid_amount ?? 0)
                            }
                        />
                    </Column>
                )}
            </Row>
            {data?.myStadiumEvent?.stadium_event_type ===
                StadiumEventType.ACADEMY_SESSION && (
                <Column flex={1}>
                    <Attendances
                        data={data?.myStadiumEvent.attendance.data}
                        pageCount={
                            data?.myStadiumEvent.attendance.pageInfo?.totalCount
                        }
                        loading={loading}
                        refetch={refetch}
                    />
                </Column>
            )}
        </Column>
    );
};

export default Event;
