import { useForm } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import { Box, Paper, Typography } from '@mui/material';

import { FormEdit } from './types';

import {
    BackButton,
    Button,
    Column,
    Form,
    Input,
    InputPhone,
    Row,
} from '@/components';
import {
    useDetailsGuadianQuery,
    useUpdateAcademyGuardianMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { toast } from 'sonner';

export const EditGuardian = () => {
    const { t } = useTranslation('Parents');
    const { id } = useParams();
    const methods = useForm<FormEdit>({
        defaultValues: {
            CIN: '',
            email: '',
            lastName: '',
            firstName: '',
            job: '',
            note: '',
            phone: '',
        },
    });
    const { data } = useDetailsGuadianQuery({
        variables: {
            uniqueInput: {
                id: id ?? '',
            },
        },
        onCompleted: (data) => {
            methods.reset({
                CIN: data?.academyGuardian?.identifier || '',
                email: data?.academyGuardian?.email || '',
                lastName: data?.academyGuardian?.last_name || '',
                firstName: data?.academyGuardian?.first_name || '',
                job: data?.academyGuardian?.job || '',
                note: data?.academyGuardian?.note || '',
                phone: data?.academyGuardian?.phone || '',
            });
        },
    });

    const [updateAcademyGuardian, { loading }] =
        useUpdateAcademyGuardianMutation();

    const onSubmit = (formData: FormEdit) => {
        updateAcademyGuardian({
            variables: {
                updateAcademyGuardianInput: {
                    academy_guardian_id:
                        data?.academyGuardian?.academy_guardian_id || '',
                    identifier: formData?.CIN,
                    first_name: formData?.firstName,
                    last_name: formData?.lastName,
                    ...(formData?.job && { job: formData?.job }),
                    ...(formData?.note && { note: formData?.note }),
                    ...(formData?.email && { email: formData?.email }),
                    phone: formData?.phone,
                    ...(formData?.secondPhone && {
                        second_phone: formData?.secondPhone,
                    }),
                },
            },
            onCompleted: () => {
                toast.success(t('SuccessMessage'));
                window.history.back();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };

    return (
        <Form methods={methods} onSubmit={onSubmit} maxWidth={'100%'}>
            <Paper
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                }}
            >
                <Row alignItems="center" justifyContent="space-between">
                    <BackButton />
                </Row>

                <Column gap={3}>
                    <Typography variant="h5" component="h1" fontWeight="bold">
                        {t('EditGuardian')}
                    </Typography>
                    <Row gap={1}>
                        <Input
                            name="CIN"
                            type="text"
                            variant="outlined"
                            placeholder={t('CIN')}
                            size="small"
                            minLength={1}
                            required
                        />
                        <Input
                            name="email"
                            variant="outlined"
                            placeholder={t('Email')}
                            size="small"
                        />
                    </Row>
                    <Row gap={1}>
                        <Input
                            name="firstName"
                            variant="outlined"
                            placeholder={t('FirstName')}
                            size="small"
                            minLength={1}
                            required
                        />
                        <Input
                            name="lastName"
                            variant="outlined"
                            placeholder={t('LastName')}
                            size="small"
                            minLength={1}
                            required
                        />
                    </Row>
                    <Row gap={1}>
                        <InputPhone
                            name="phone"
                            variant="outlined"
                            placeholder={t('Phone')}
                            size="small"
                            required
                        />
                        <InputPhone
                            name="secondPhone"
                            variant="outlined"
                            placeholder={t('SecondPhone')}
                            size="small"
                        />
                    </Row>
                    <Row>
                        <Input
                            name="job"
                            type="text"
                            variant="outlined"
                            placeholder={t('Job')}
                            size="small"
                            minLength={1}
                        />
                    </Row>
                    <Row>
                        <Input
                            name="note"
                            type="text"
                            multiline
                            rows={5}
                            variant="outlined"
                            placeholder={t('Note')}
                            minLength={1}
                        />
                    </Row>
                </Column>
                <Box display="flex" justifyContent="flex-end" paddingTop={2}>
                    <Button
                        variant="contained"
                        loading={loading}
                        type="submit"
                        sx={{
                            textTransform: 'capitalize',
                            padding: '8px 16px',
                            fontSize: '14px',
                            borderRadius: '8px',
                        }}
                    >
                        {t('Submit')}
                    </Button>
                </Box>
            </Paper>
        </Form>
    );
};
