import { useState } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { IconButton, Typography } from '@mui/material';

import { Button, Column, Form, Input, Row, Select } from '@/components';
import {
    AcademyPresenceStatus,
    useCreateAcademyEventAttendanceMutation,
    useParticipantsNamesQuery,
} from '@/graphql/types';
import { formatNames } from '@/helpers';
import { useTranslation } from '@/hooks';
import SearchableDropdown from '@/pages/main/academies/participants/SearchableDropdown';

import { toast } from 'sonner';

export const FormAdd = ({
    handleClose,
    refetch,
}: {
    handleClose: () => void;
    refetch: () => void;
}) => {
    const { t } = useTranslation('Attendances');
    const { id } = useParams();
    const [sortAsc, setSortAsc] = useState(true);
    const methods = useForm<{
        participant: string;
        status: AcademyPresenceStatus;
        note: string;
        participant_search: string;
    }>({
        defaultValues: {
            participant: '',
            status: 'PRESENT',
            note: '',
            participant_search: '',
        },
    });
    const dataWatch = useWatch({ control: methods.control });
    const { data } = useParticipantsNamesQuery({
        variables: {
            academyParticipantFindOptionsInput: {
                sortOption: {
                    field: 'name',
                    order: sortAsc ? 'asc' : 'desc',
                },
                searchOption: dataWatch?.participant_search
                    ? {
                          fields: [
                              'guardian_identifier',
                              'guardian_last_name',
                              'guardian_name',
                              'last_name',
                              'name',
                              'guardian_phone',
                              'guardian_second_phone',
                          ],
                          value: dataWatch?.participant_search || '',
                      }
                    : undefined,
            },
        },
    });
    const [addAcademyEventAttendance, { loading }] =
        useCreateAcademyEventAttendanceMutation();
    const onSubmit = (data: {
        participant: string;
        status: AcademyPresenceStatus;
        note: string;
    }) => {
        addAcademyEventAttendance({
            variables: {
                createAcademyEventAttendanceInput: {
                    academy_participant_id: data.participant,
                    presence_status: data.status,
                    note: data.note || undefined,
                    stadium_event_id: id || '',
                },
            },
            onCompleted: () => {
                handleClose();
                methods.reset();
                toast.success(t('Success'));
                refetch();
            },
        });
    };
    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <Column gap={2}>
                <Row alignContent="center" justifyContent="space-between">
                    <Typography variant="h5" component="h1">
                        {t('CreateAttendance')}
                    </Typography>

                    <IconButton onClick={handleClose}>
                        <CloseRoundedIcon />
                    </IconButton>
                </Row>
                <SearchableDropdown
                    options={
                        data?.academyParticipants?.data.map((item) => ({
                            value: item?.academy_participant_id,
                            label: formatNames(item?.name, item?.last_name),
                        })) || []
                    }
                    value={methods.watch('participant')}
                    onChange={(value) => methods.setValue('participant', value)}
                    label={t('Participant')}
                    error={methods.formState.errors.participant?.message}
                    t={t}
                    name="participant_search"
                    setSortAsc={setSortAsc}
                    sortAsc={sortAsc}
                />
                <Select
                    name="status"
                    label={t('Status')}
                    data={[
                        {
                            label: t('PRESENT'),
                            value: 'PRESENT',
                        },
                        {
                            label: t('ABSENT'),
                            value: 'ABSENT',
                        },
                        {
                            label: t('LEAVE'),
                            value: 'LEAVE',
                        },
                    ]}
                    fullWidth
                    getOptionLabel={(item) => item.label}
                    getOptionValue={(item) => item.value}
                    size="small"
                />
                <Input size="small" name="note" label={t('Note')} multiline />
                <Row alignItems="center" justifyContent="flex-end" gap={2}>
                    <Button
                        variant="outlined"
                        type="button"
                        onClick={() => {
                            methods.reset();
                            handleClose();
                        }}
                    >
                        {t('Cancel')}
                    </Button>
                    <Button loading={loading} variant="contained" type="submit">
                        {t('Save')}
                    </Button>
                </Row>
            </Column>
        </Form>
    );
};
