import { useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import { Box, Paper, Typography } from '@mui/material';

import { FormProps, ItemProps } from './types';

import {
    Button,
    Column,
    Form,
    ModalConfirmation,
    Row,
    Search,
    Table,
} from '@/components';
import { ModalAddGuardian } from '@/components/ui/modals/modalAddGuardian';
import { Svgs } from '@/constants';
import {
    AcademyGuardiansQuery,
    useAcademyGuardiansQuery,
    useCreateAcademyGuardianMutation,
    useDeleteAcademyGuardianMutation,
    useUpdateAcademyGuardianMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useQueryParams, useTheme, useTranslation } from '@/hooks';

import moment from 'moment';
import { toast } from 'sonner';

const defaultValues = {
    search: '',
    CIN: '',
    FirstName: '',
    LastName: '',
    job: '',
    note: '',
    email: '',
    phone: '',
    secondPhone: '',
};
export const Parents = () => {
    const { t } = useTranslation('Parents');
    const { darkMode } = useTheme();
    const {
        page = 1,
        limit = 10,
        query,
        sortField,
        sortOrder,
    } = useQueryParams();
    const navigate = useNavigate();
    const methods = useForm<FormProps>({
        defaultValues,
    });
    const [isOpen, setIsOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [academyGuardian, setAcademyGuardian] = useState<ItemProps | null>(
        null,
    );

    const { data, loading, refetch } = useAcademyGuardiansQuery({
        variables: {
            academyGuardianFindOptionsInput: {
                searchOption: query && {
                    fields: [
                        'email',
                        'last_name',
                        'first_name',
                        'phone',
                        'identifier',
                        'second_phone',
                    ],
                    value: query,
                },
                sortOption: sortField && {
                    field: sortField,
                    order: sortOrder,
                },
            },
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
        },
    });

    const [deleteAcademyGuardianMutation] = useDeleteAcademyGuardianMutation();

    const onShowModal = () => {
        setAcademyGuardian(null);
        methods.reset(defaultValues);
        setIsOpen(true);
    };
    const onCloseModal = () => {
        setIsOpen(false);
    };
    const ShowModal = (
        userId: AcademyGuardiansQuery['academyGuardians']['data'][0],
    ) => {
        setAcademyGuardian(userId);
        setModalOpen(true);
    };
    const onEdit = (user: ItemProps) => {
        setAcademyGuardian(user);
        methods.reset((obj) => ({
            ...obj,
            CIN: user?.identifier || '',
            FirstName: user?.first_name || '',
            LastName: user?.last_name || '',
            job: user?.job || '',
            note: user?.note || '',
            email: user?.email || '',
            phone: user?.phone || '',
            secondPhone: user?.second_phone || '',
        }));
        setIsOpen(true);
    };

    const handleDeleteGuardian = () => {
        if (academyGuardian) {
            deleteAcademyGuardianMutation({
                variables: {
                    uniqueInput: { id: academyGuardian?.academy_guardian_id },
                },
                onCompleted: () => {
                    toast.success(t('GuardianDeletedSuccessfully'));
                    setModalOpen(false);
                    refetch();
                },
                onError: (error) => {
                    setModalOpen(false);
                    getErrorMessage(error);
                },
            });
        }
    };

    const [createAcademyGuardian, { loading: createLoading }] =
        useCreateAcademyGuardianMutation();
    const [updateAcademyGuardian, { loading: updateLoading }] =
        useUpdateAcademyGuardianMutation();

    const onSubmit = (data: FormProps) => {
        if (academyGuardian?.academy_guardian_id) {
            updateAcademyGuardian({
                variables: {
                    updateAcademyGuardianInput: {
                        academy_guardian_id:
                            academyGuardian?.academy_guardian_id,
                        identifier: data.CIN,
                        first_name: data.FirstName,
                        last_name: data.LastName,
                        ...(data.job && { job: data.job }),
                        ...(data.note && { note: data.note }),
                        ...(data.email && { email: data.email }),
                        phone: data.phone,
                        ...(data.secondPhone && {
                            second_phone: data.secondPhone,
                        }),
                    },
                },
                onCompleted: () => {
                    methods.reset();
                    toast.success(t('SuccessMessage'));
                    setIsOpen(false);
                    refetch();
                },
                onError: (error) => {
                    setIsOpen(false);
                    getErrorMessage(error);
                },
            });
        } else {
            createAcademyGuardian({
                variables: {
                    createAcademyGuardianInput: {
                        identifier: data.CIN,
                        first_name: data.FirstName,
                        last_name: data.LastName,
                        ...(data.job && { job: data.job }),
                        ...(data.note && { note: data.note }),
                        ...(data.email && { email: data.email }),
                        ...(data.secondPhone && {
                            second_phone: data.secondPhone,
                        }),
                        phone: data.phone,
                    },
                },
                onCompleted: () => {
                    methods.reset();
                    toast.success(t('SuccessMessage'));
                    setIsOpen(false);
                    refetch();
                },
                onError: (error) => {
                    setIsOpen(false);
                    getErrorMessage(error);
                },
            });
        }
    };

    return (
        <Form methods={methods} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Parents')}</Typography>
                    <Typography>{t('ViewCurrentGuardians')}</Typography>
                </Column>
                <Button variant="contained" onClick={onShowModal}>
                    {t('AddGuardian')}
                </Button>
            </Row>
            <Column gap={3}>
                <Paper>
                    <Search />
                </Paper>
                <Box
                    onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (!target.closest('.MuiIconButton-root')) {
                            const row = (
                                e.currentTarget as HTMLElement
                            ).closest('[data-row-id]');
                            if (row) {
                                const id = row.getAttribute('data-row-id');
                                if (id) navigate(`/academies/parents/${id}`);
                            }
                        }
                    }}
                    sx={{ cursor: 'pointer' }}
                >
                    <Table
                        onRowClick={(row) => {
                            navigate(
                                `/academies/parents/${row?.academy_guardian_id}`,
                            );
                        }}
                        count={
                            data?.academyGuardians?.pageInfo?.totalCount || 0
                        }
                        loading={loading}
                        data={data?.academyGuardians?.data || []}
                        columns={[
                            {
                                type: 'text',
                                header: t('LastName'),
                                field: 'last_name',
                                sortable: true,
                            },
                            {
                                type: 'text',
                                header: t('FirstName'),
                                field: 'first_name',
                                sortable: true,
                            },
                            {
                                type: 'text',
                                header: t('Phone'),
                                field: 'phone',
                                sortable: true,
                            },
                            {
                                type: 'text',
                                header: t('CIN'),
                                field: 'identifier',
                                sortable: true,
                            },
                            {
                                type: 'text',
                                header: t('CreatedAt'),
                                field: 'created_at',
                                sortable: true,
                                format: (value) =>
                                    moment(value).format('YYYY-MM-DD HH:mm'),
                            },
                            {
                                type: 'actions',
                                header: t('Actions'),
                                field: 'academy_guardian_id',
                                headerAlign: 'end',
                                cellAlign: 'end',
                                getActions: (row) => [
                                    {
                                        icon: (
                                            <Svgs.Edit
                                                fill={
                                                    darkMode
                                                        ? '#F2F2F2'
                                                        : 'black'
                                                }
                                            />
                                        ),
                                        onClick: () => onEdit(row),
                                        tooltip: t('Edit'),
                                    },
                                    {
                                        icon: <Svgs.Trash />,
                                        onClick: () => ShowModal(row),
                                        tooltip: t('Delete'),
                                    },
                                ],
                            },
                        ]}
                    />
                </Box>
            </Column>
            <ModalAddGuardian
                onSubmit={onSubmit}
                textButton={t('Submit')}
                open={isOpen}
                handleClose={onCloseModal}
                loading={createLoading || updateLoading}
            />
            <ModalConfirmation
                title={t('DeleteGuardian')}
                message={t('AreYouSureToDeleteGuardian')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setModalOpen(false)}
                onClickRight={handleDeleteGuardian}
                handleClose={() => setModalOpen(false)}
                open={modalOpen}
                isDelete={true}
            />
        </Form>
    );
};
