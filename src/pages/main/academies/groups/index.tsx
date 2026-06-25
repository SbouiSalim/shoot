import { useMemo, useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import ClearIcon from '@mui/icons-material/Clear';
import { Box, Typography } from '@mui/material';

import { BoxSearch } from './styles';

import {
    Button,
    Column,
    Container,
    Form,
    ModalConfirmation,
    Row,
    Search,
    Table,
} from '@/components';
import { Svgs } from '@/constants';
import {
    AcademyGroupsQuery,
    useAcademyGroupsQuery,
    useCreateAcademyGroupMutation,
    useDeleteAcademyGroupMutation,
    useUpdateAcademyGroupMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useQueryParams, useTheme, useTranslation } from '@/hooks';
import { formatMonthYear } from '@/utils/dateFormatter';
import { ApolloError } from '@apollo/client';

import { SideForm } from './form';

import { toast } from 'sonner';

const perPage = 10;

export const Groups = () => {
    const { t, i18n } = useTranslation('Groups');

    const { darkMode } = useTheme();
    const {
        page = 1,
        limit = perPage,
        query,
        sortField,
        sortOrder = 'desc',
    } = useQueryParams();
    const [visibility, setVisibility] = useState<
        'create' | 'edit' | 'view' | false
    >(false);
    const navigate = useNavigate();
    const methods = useForm<{
        name: string | null;
        description: string | null;
        color: string | null;
    }>({
        defaultValues: { name: '', description: '', color: '' },
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [academyGroup, setAcademyGroup] = useState<
        AcademyGroupsQuery['academyGroups']['data'][0] | null
    >(null);

    const [createGroup, { loading: loadingCreate }] =
        useCreateAcademyGroupMutation();

    const [updateGroup, { loading: loadingUpdate }] =
        useUpdateAcademyGroupMutation();

    const handleSubmit = async (data: {
        name: string;
        description: string;
        color: string;
    }) => {
        try {
            if (academyGroup) {
                await updateGroup({
                    variables: {
                        updateAcademyGroupInput: {
                            name: data.name,
                            description: data.description || null,
                            academy_group_id: academyGroup.academy_group_id,
                            color: data.color || null,
                        },
                    },
                });
            } else {
                await createGroup({
                    variables: {
                        createAcademyGroupInput: {
                            description: data.description || null,
                            name: data.name,
                            color: data.color || null,
                        },
                    },
                });
            }
            toast.success(t('SuccessMessage'));
            setAcademyGroup(null);
            setVisibility(false);
            refetch();
        } catch (error: unknown) {
            getErrorMessage(error as ApolloError);
        }
    };
    const { data, loading, refetch } = useAcademyGroupsQuery({
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            academyGroupFindOptionsInput: {
                searchOption: query && {
                    fields: ['name'],
                    value: query,
                },
                sortOption: sortField && {
                    field: sortField,
                    order: sortOrder,
                },
            },
        },
    });
    const memoizedData = useMemo(() => data, [data]);
    const [deleteAcademyGroupMutation] = useDeleteAcademyGroupMutation();

    const handleDeleteGroup = () => {
        if (academyGroup) {
            deleteAcademyGroupMutation({
                variables: {
                    uniqueInput: { id: academyGroup.academy_group_id },
                },
                onCompleted: () => {
                    toast.success(t('GroupDeletedSuccessfully'));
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

    const onAdd = () => {
        if (visibility === 'create') {
            setVisibility(false);
            setAcademyGroup(null);
        } else {
            setVisibility('create');
            setAcademyGroup(null);
            methods.reset({
                name: '',
                description: '',
            });
        }
    };

    return (
        <Form methods={methods} onSubmit={handleSubmit} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Groups')}</Typography>
                    <Typography>{t('ViewCurrentGroups')}</Typography>
                </Column>
                <Button variant="contained" onClick={onAdd}>
                    {visibility === 'create' ? t('Close') : t('AddGroup')}
                </Button>
            </Row>
            <Container visibilityLeft={!!visibility} flexLeft={5} flexRight={3}>
                <Column gap={3}>
                    <BoxSearch>
                        <Column gap={1} flex={3}>
                            <Search />
                        </Column>
                    </BoxSearch>
                    <Box
                        onClick={(e) => {
                            const target = e.target as HTMLElement;
                            if (!target.closest('.MuiIconButton-root')) {
                                const row = (
                                    e.currentTarget as HTMLElement
                                ).closest('[data-row-id]');
                                if (row) {
                                    const id = row.getAttribute('data-row-id');
                                    if (id) navigate(`/academies/groups/${id}`);
                                }
                            }
                        }}
                        sx={{ cursor: 'pointer' }}
                    >
                        <Table
                            data={memoizedData?.academyGroups?.data || []}
                            onRowClick={(row) => {
                                navigate(
                                    `/academies/groups/${row?.academy_group_id}`,
                                );
                            }}
                            columns={[
                                {
                                    type: 'node',
                                    header: t('name'),
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    sortable: true,
                                    sortKey: 'name',
                                    render: (row) => (
                                        <Box position="relative">
                                            <Box
                                                sx={{
                                                    paddingInlineStart: '20px',
                                                    '&::before': {
                                                        content: '""',
                                                        position: 'absolute',
                                                        borderRadius: '2px',
                                                        top: '50%',
                                                        insetInlineStart: '0',
                                                        transform:
                                                            'translateY(-50%)',
                                                        width: '10px',
                                                        transition:
                                                            'background-color 3s',
                                                        height: '30px',
                                                        backgroundColor:
                                                            row.color,
                                                    },
                                                }}
                                            >
                                                {row?.name}
                                                <Box color="#ACACAC">
                                                    {' '}
                                                    {formatMonthYear(
                                                        row?.created_at,
                                                        i18n.language,
                                                    )}
                                                </Box>
                                            </Box>
                                        </Box>
                                    ),
                                },
                                {
                                    type: 'text',
                                    header: t('TotalParticipant'),
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    format: (row) => {
                                        return row?.participants?.pageInfo
                                            ?.totalCount;
                                    },
                                },
                                {
                                    type: 'text',
                                    header: t('TotalCoach'),
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    format: (row) => {
                                        return row?.involved_coaches?.pageInfo
                                            ?.totalCount;
                                    },
                                },
                                {
                                    type: 'actions',
                                    header: t('Actions'),
                                    field: 'academy_group_id',
                                    headerAlign: 'end',
                                    cellAlign: 'end',
                                    getActions: (row) => [
                                        {
                                            icon:
                                                row.academy_group_id ===
                                                    academyGroup?.academy_group_id &&
                                                visibility === 'edit' ? (
                                                    <ClearIcon />
                                                ) : (
                                                    <Svgs.Edit
                                                        fill={
                                                            darkMode
                                                                ? '#F2F2F2'
                                                                : 'black'
                                                        }
                                                    />
                                                ),
                                            onClick: () => {
                                                if (
                                                    academyGroup?.academy_group_id ===
                                                        row.academy_group_id &&
                                                    visibility === 'edit'
                                                ) {
                                                    setAcademyGroup(null);
                                                    setVisibility(false);
                                                    methods.reset();
                                                } else {
                                                    methods.reset({
                                                        name: row?.name,
                                                        description:
                                                            row?.description,
                                                        color: row?.color || '',
                                                    });
                                                    setVisibility('edit');
                                                    setAcademyGroup(row);
                                                }
                                            },
                                            tooltip: t('Edit'),
                                        },
                                        {
                                            icon: (
                                                <Svgs.Trash
                                                    stroke={'#FF3A44'}
                                                />
                                            ),
                                            onClick: () => {
                                                setAcademyGroup(row);
                                                setModalOpen(true);
                                            },
                                            tooltip: t('Delete'),
                                        },
                                    ],
                                },
                            ]}
                            count={
                                data?.academyGroups?.pageInfo?.totalCount || 0
                            }
                            loading={loading && !memoizedData}
                        />
                    </Box>
                </Column>
                <SideForm
                    selected={academyGroup}
                    handleClose={() => {
                        setVisibility(false);
                        setAcademyGroup(null);
                    }}
                    loadingCreate={loadingCreate}
                    loadingUpdate={loadingUpdate}
                />
            </Container>
            <ModalConfirmation
                title={t('DeleteGroup')}
                message={t('AreYouSureToDeleteGroup')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setModalOpen(false)}
                onClickRight={handleDeleteGroup}
                handleClose={() => setModalOpen(false)}
                open={modalOpen}
                isDelete={true}
            />
        </Form>
    );
};
