import { useForm } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import { Paper, Typography } from '@mui/material';

import { BackButton, Button, Column, Form, Input, Row } from '@/components';
import { ColorPicker } from '@/components';
import {
    useAcademyGroupQuery,
    useUpdateAcademyGroupMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';
import { ApolloError } from '@apollo/client';

import { toast } from 'sonner';

export const Edit = () => {
    const { t } = useTranslation('Groups');
    const navigate = useNavigate();
    const { id } = useParams();
    const methods = useForm({
        defaultValues: {
            color: '',
            name: '',
            description: '',
        },
    });

    const { data: dataGroup } = useAcademyGroupQuery({
        variables: {
            uniqueInput: {
                id: id || '',
            },
        },
        onCompleted: (data) => {
            methods.reset({
                color: data?.academyGroup?.color || '',
                name: data?.academyGroup?.name || '',
                description: data?.academyGroup?.description || '',
            });
        },
    });
    const [updateGroup, { loading }] = useUpdateAcademyGroupMutation();
    const handleSubmit = async (data: {
        name: string;
        description: string;
        color: string;
    }) => {
        try {
            await updateGroup({
                variables: {
                    updateAcademyGroupInput: {
                        name: data.name,
                        description: data.description || null,
                        academy_group_id:
                            dataGroup?.academyGroup?.academy_group_id || '',
                        color: data.color || null,
                    },
                },
                onCompleted: () => {
                    toast.success(t('SuccessUpdatedGroup'));
                    navigate('/academies/groups');
                },
            });
        } catch (error: unknown) {
            getErrorMessage(error as ApolloError);
        }
    };

    return (
        <Form methods={methods} onSubmit={handleSubmit}>
            <Paper
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    p: 4,
                    maxWidth: '100%',
                    margin: ' auto',
                    borderRadius: '12px',
                }}
            >
                <Row alignItems="center" justifyContent="space-between">
                    <BackButton />
                </Row>
                <Typography variant="h5" component="h1" fontWeight="bold">
                    {t('EditGroup')}
                </Typography>

                <Column gap={3}>
                    <Row gap={2} alignItems="center">
                        <ColorPicker name="color" title={t('GroupColor')} />
                        <Input
                            name="name"
                            required
                            minLength={3}
                            label={t('GroupName')}
                            fullWidth
                        />
                    </Row>

                    <Input
                        name="description"
                        label={t('Description')}
                        multiline
                        rows={4}
                        fullWidth
                    />
                </Column>

                <Row justifyContent="flex-end">
                    <Button
                        type="submit"
                        loading={loading}
                        variant="contained"
                        sx={{
                            padding: '6px 16px',
                            fontSize: '14px',
                            borderRadius: '8px',
                        }}
                    >
                        {t('Save')}
                    </Button>
                </Row>
            </Paper>
        </Form>
    );
};
