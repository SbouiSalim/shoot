import { useState } from 'react';

import { SubmitHandler, useForm } from 'react-hook-form';

import ClearIcon from '@mui/icons-material/Clear';
import { Box, Typography } from '@mui/material';

import { BoxSearch } from './styles';

import { FormProps } from './types';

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
    StadiumRolesQuery,
    useCreateStadiumRoleMutation,
    useDeleteStadiumRoleMutation,
    useStadiumPermissionsQuery,
    useStadiumRolesQuery,
    useUpdateStadiumRoleMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useAuth, useQueryParams, useTranslation } from '@/hooks';

import { SideForm } from './form';

import moment from 'moment';
import { toast } from 'sonner';

const perPage = 10;

export const Roles = () => {
    const { t } = useTranslation('Roles');
    const { User } = useAuth();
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

    const [open, setOpen] = useState(false);
    const [roleToDelete, setRoleToDelete] = useState<
        StadiumRolesQuery['stadiumRoles']['data'][0] | null
    >(null);
    const [selected, setSelected] = useState<
        StadiumRolesQuery['stadiumRoles']['data'][0] | null
    >(null);

    const methods = useForm<FormProps>({
        defaultValues: {
            description: '',
            name: '',
            permissions_ids: [],
        },
    });

    const [CreateData, { loading: CreateLoading }] =
        useCreateStadiumRoleMutation({
            onCompleted: () => {
                toast.success(t('RoleCreateSucess'));
                setSelected(null);
                setVisibility(false);
                refetch();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    const [UpdateData, { loading: UpdateLoading }] =
        useUpdateStadiumRoleMutation({
            onCompleted: () => {
                toast.success(t('RoleUpdateSuccess'));
                setSelected(null);
                setVisibility(false);
                refetch();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    const [DeleteData, { loading: DeleteLoading }] =
        useDeleteStadiumRoleMutation({
            onCompleted: () => {
                toast.success(t('RoleDeleteSuccess'));
                refetch();
                setOpen(false);
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });

    const { data: permissions } = useStadiumPermissionsQuery({
        onCompleted: (res) => {
            methods.reset((obj) => ({
                ...obj,
                permissions_ids:
                    res?.stadiumPermissions?.data?.map((item) => ({
                        stadium_permission_id: item.stadium_permission_id,
                        name: item.name,
                        description: item.description || '',
                        isChecked: false,
                    })) || [],
                name: '',
                description: '',
            }));
        },
    });

    const { data, loading, refetch } = useStadiumRolesQuery({
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            stadiumRoleFindOptionsInput: {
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

    const onSubmit: SubmitHandler<FormProps> = (data) => {
        if (visibility === 'create') {
            CreateData({
                variables: {
                    createStadiumRoleInput: {
                        name: data?.name,
                        description: data?.description,
                        permissions_ids: data?.permissions_ids
                            .filter((x) => x.isChecked)
                            .map((x) => x.stadium_permission_id),
                    },
                },
            });
        } else if (visibility === 'edit' && selected) {
            UpdateData({
                variables: {
                    updateStadiumRoleInput: {
                        stadium_role_id: selected?.stadium_role_id,
                        name: data?.name,
                        description: data?.description,
                        permissions_ids: data?.permissions_ids
                            .filter((x) => x.isChecked)
                            .map((x) => x.stadium_permission_id),
                    },
                },
            });
        }
    };

    const openDelete = (item: StadiumRolesQuery['stadiumRoles']['data'][0]) => {
        setOpen(true);
        setRoleToDelete(item);
    };

    const onConfirmDelete = () => {
        DeleteData({
            variables: {
                uniqueInput: { id: roleToDelete?.stadium_role_id || '' },
            },
        });
    };

    const onAdd = () => {
        if (visibility === 'create') {
            setVisibility(false);
            setSelected(null);
            methods.reset({
                description: '',
                name: '',
                permissions_ids: [],
            });
        } else {
            setVisibility('create');
            setSelected(null);
            methods.reset({
                name: '',
                permissions_ids:
                    permissions?.stadiumPermissions?.data?.map((item) => ({
                        stadium_permission_id: item.stadium_permission_id,
                        name: item.name,
                        description: item.description || '',
                        isChecked: false,
                    })) || [],
            });
            methods.setFocus('name');
        }
    };

    return (
        <Form methods={methods} onSubmit={onSubmit} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Roles')}</Typography>
                    <Typography>{t('ViewCurrentRoles')}</Typography>
                </Column>
                <Button variant="contained" onClick={onAdd}>
                    {visibility === 'create' ? t('Close') : t('AddRole')}
                </Button>
            </Row>

            <Container visibilityLeft={!!visibility} flexLeft={5} flexRight={2}>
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
                                    const role = data?.stadiumRoles.data.find(
                                        (r) =>
                                            r.stadium_role_id ===
                                            row.getAttribute('data-row-id'),
                                    );
                                    if (role) {
                                        setSelected(role);
                                        setVisibility('view');
                                        methods.reset({
                                            name: role.name,
                                            permissions_ids:
                                                permissions?.stadiumPermissions?.data?.map(
                                                    (perm) => ({
                                                        stadium_permission_id:
                                                            perm.stadium_permission_id,
                                                        name: perm.name,
                                                        description:
                                                            perm.description ||
                                                            '',
                                                        isChecked:
                                                            !!role?.permissions?.data?.find(
                                                                (x) =>
                                                                    x?.stadium_permission_code ===
                                                                    perm?.stadium_permission_code,
                                                            ),
                                                    }),
                                                ) || [],
                                        });
                                    }
                                }
                            }
                        }}
                        sx={{ cursor: 'pointer' }}
                    >
                        <Table
                            data={data?.stadiumRoles?.data || []}
                            count={
                                data?.stadiumRoles?.pageInfo?.totalCount || 0
                            }
                            loading={loading}
                            onRowClick={(item) => {
                                setSelected(item);
                                setVisibility('view');
                                methods.reset({
                                    name: item.name,
                                    permissions_ids:
                                        permissions?.stadiumPermissions?.data?.map(
                                            (perm) => ({
                                                stadium_permission_id:
                                                    perm.stadium_permission_id,
                                                name: perm.name,
                                                description:
                                                    perm.description || '',
                                                isChecked:
                                                    !!item?.permissions?.data?.find(
                                                        (x) =>
                                                            x?.stadium_permission_code ===
                                                            perm?.stadium_permission_code,
                                                    ),
                                            }),
                                        ) || [],
                                });
                            }}
                            columns={[
                                {
                                    type: 'text',
                                    header: t('Name'),
                                    field: 'name',
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    sortable: true,
                                    format: (value) => value || '-',
                                },
                                {
                                    type: 'text',
                                    header: t('Description'),
                                    field: 'description',
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    format: (value) => value || '-',
                                },
                                {
                                    type: 'text',
                                    header: t('CreatedAt'),
                                    field: 'created_at',
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    format: (value) =>
                                        moment(value).format(
                                            'YYYY-MM-DD HH:mm',
                                        ) || '-',
                                },
                                {
                                    type: 'actions',
                                    header: t('Actions'),
                                    field: 'stadium_role_id',
                                    headerAlign: 'end',
                                    cellAlign: 'end',
                                    getActions: (row) => [
                                        {
                                            icon:
                                                row.stadium_role_id ===
                                                    selected?.stadium_role_id &&
                                                visibility === 'edit' ? (
                                                    <ClearIcon />
                                                ) : (
                                                    <Svgs.Edit
                                                        fill={
                                                            !row.stadium_id ||
                                                            !User?.current_stadium_permissions?.data
                                                                .map(
                                                                    (x) =>
                                                                        x.stadium_permission_code,
                                                                )
                                                                ?.includes(
                                                                    'UPDATE_STADIUM_ROLE',
                                                                )
                                                                ? '#000'
                                                                : '#ffffff'
                                                        }
                                                    />
                                                ),
                                            disabled:
                                                !row.stadium_id ||
                                                !User?.current_stadium_permissions?.data
                                                    .map(
                                                        (x) =>
                                                            x.stadium_permission_code,
                                                    )
                                                    ?.includes(
                                                        'UPDATE_STADIUM_ROLE',
                                                    ),
                                            onClick: () => {
                                                if (
                                                    selected?.stadium_role_id ===
                                                        row.stadium_role_id &&
                                                    visibility === 'edit'
                                                ) {
                                                    setSelected(null);
                                                    setVisibility(false);
                                                    methods.setValue(
                                                        'name',
                                                        '',
                                                    );
                                                    methods.setValue(
                                                        'description',
                                                        '',
                                                    );
                                                } else {
                                                    methods.reset({
                                                        name: row.name,
                                                        description:
                                                            row.description ||
                                                            '',
                                                        permissions_ids:
                                                            permissions?.stadiumPermissions?.data?.map(
                                                                (item) => ({
                                                                    stadium_permission_id:
                                                                        item.stadium_permission_id,
                                                                    name: item.name,
                                                                    description:
                                                                        item.description ||
                                                                        '',
                                                                    isChecked:
                                                                        !!row?.permissions?.data?.find(
                                                                            (
                                                                                x,
                                                                            ) =>
                                                                                x?.stadium_permission_code ===
                                                                                item?.stadium_permission_code,
                                                                        ),
                                                                }),
                                                            ) || [],
                                                    });
                                                    setVisibility('edit');
                                                    setSelected(row);
                                                }
                                            },
                                            tooltip: t('Edit'),
                                        },
                                        {
                                            icon: <Svgs.Trash />,
                                            onClick: () => openDelete(row),
                                            tooltip: t('Delete'),
                                            disabled:
                                                !row.stadium_id ||
                                                !User?.current_stadium_permissions?.data
                                                    .map(
                                                        (x) =>
                                                            x.stadium_permission_code,
                                                    )
                                                    ?.includes(
                                                        'DELETE_STADIUM_ROLE',
                                                    ),
                                        },
                                    ],
                                },
                            ]}
                        />
                    </Box>
                </Column>
                <SideForm
                    visibility={visibility}
                    selected={selected}
                    loading={CreateLoading || UpdateLoading}
                    handleClose={() => {
                        setVisibility(false);
                        setSelected(null);
                    }}
                />
            </Container>
            <ModalConfirmation
                title={`${t('ConfirmDeleteRole')} ${roleToDelete?.name} ${t('QuestionMark')}`}
                onClickLeft={onConfirmDelete}
                textButtonLeft={t('Confirm')}
                textButtonRight={t('Cancel')}
                leftLoading={DeleteLoading}
                isDelete
                onClickRight={() => {
                    setOpen(false), setRoleToDelete(null);
                }}
                open={open}
            />
        </Form>
    );
};
