import { useState } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import ClearIcon from '@mui/icons-material/Clear';
import { Box, Paper, Typography } from '@mui/material';

import { BoxSearch } from './styles';

import { FormProps } from './types';

import {
    Button,
    Column,
    Container,
    Form,
    Input,
    InputPhone,
    ModalConfirmation,
    RadioGroup,
    Row,
    Search,
    Select,
    Table,
} from '@/components';
import { Svgs } from '@/constants';
import {
    StadiumEmploymentsQuery,
    useCreateStadiumEmploymentMutation,
    useDeleteStadiumEmploymentMutation,
    useGetUsersQuery,
    useStadiumEmploymentsQuery,
    useStadiumRolesQuery,
    useUpdateStadiumEmploymentMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';
import { ApolloError } from '@apollo/client';

import moment from 'moment';
import { toast } from 'sonner';

const perPage = 10;

export const Employees = () => {
    const { t } = useTranslation('Employees');
    const {
        page = 1,
        limit = perPage,
        query,
        sortField,
        sortOrder,
    } = useQueryParams();
    const [notFound, setNotFound] = useState(false);
    const methods = useForm<FormProps>({
        defaultValues: {
            type: '',
            email: '',
            firstName: '',
            lastName: '',
            salary: '',
            isActive: true,
            phoneNumber: '+216',
            roleId: '',
            userId: '',
        },
    });
    const isInternal =
        useWatch({ control: methods.control, name: 'type' }) === 'Internal';
    const email = useWatch({ control: methods.control, name: 'email' });

    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState<
        StadiumEmploymentsQuery['stadiumEmployments']['data'][0] | null
    >(null);
    const [visibility, setVisibility] = useState<false | 'create' | 'edit'>(
        false,
    );

    const { data, loading, refetch } = useStadiumEmploymentsQuery({
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            stadiumEmploymentFindOptionsInput: {
                searchOption: query && {
                    fields: ['optional_name'],
                    value: query,
                },
                sortOption: sortField && {
                    field: sortField,
                    order: sortOrder,
                },
            },
        },
    });

    useGetUsersQuery({
        variables: {
            userFindOptionsInput: {
                filterOption: {
                    field: 'email',
                    values: [methods.getValues('email')],
                },
            },
        },
        onError: () => {},
        onCompleted: (data) => {
            if (data?.users?.data.length === 0) {
                setNotFound(true);
            } else {
                setNotFound(false);
                methods.reset((obj) => ({
                    ...obj,
                    firstName: data?.users?.data[0]?.first_name || '',
                    lastName: data?.users?.data[0]?.last_name || '',
                    userId: data?.users?.data[0]?.user_id || '',
                    phoneNumber:
                        obj.phoneNumber ||
                        data?.users?.data[0]?.phoneNumber?.phone_number_value ||
                        '',
                }));
            }
        },
        skip: !email || !isInternal,
    });

    const [deleteEmployee] = useDeleteStadiumEmploymentMutation();
    const [updateEmployee, { loading: loadingUpdate }] =
        useUpdateStadiumEmploymentMutation();
    const [createEmployee, { loading: loadingCreate }] =
        useCreateStadiumEmploymentMutation();
    const { data: roleData } = useStadiumRolesQuery({
        fetchPolicy: 'cache-and-network',
    });

    const handleOpen = () => {
        methods.reset({
            type: '',
            email: '',
            firstName: '',
            lastName: '',
            salary: '',
            isActive: true,
            phoneNumber: '+216',
            roleId: '',
            userId: '',
        });
        setSelectedEmployee(null);
        visibility === 'create'
            ? setVisibility(false)
            : setVisibility('create');
    };
    const handleClose = () => {
        setVisibility(false);
    };

    const confirmDeleteEmployee = (
        Emp: StadiumEmploymentsQuery['stadiumEmployments']['data'][0],
    ) => {
        setSelectedEmployee(Emp);
        setDeleteModalOpen(true);
    };

    const handleDeleteEmployee = async () => {
        if (selectedEmployee) {
            await deleteEmployee({
                variables: {
                    uniqueInput: {
                        id: selectedEmployee.stadium_employment_id,
                    },
                },
                onCompleted: () => {
                    toast.success(t('EmployeeDeletedSuccessfully'));
                    refetch();
                },
                onError: (error) => getErrorMessage(error),
            });
        }
    };
    const handleSubmit = async (data: FormProps) => {
        try {
            const input = {
                is_active: data.isActive,
                optional_last_name: data.lastName || '',
                optional_name: data.firstName || '',
                optional_email: data.email,
                optional_phone_number: data.phoneNumber || '',
                stadium_role_id: data.roleId || undefined,
                salary: Number(data.salary),
                user_id: data.userId || undefined,
            };
            if (selectedEmployee) {
                await updateEmployee({
                    variables: {
                        updateStadiumEmploymentInput: {
                            ...input,
                            stadium_employment_id:
                                selectedEmployee.stadium_employment_id,
                        },
                    },
                });
            } else {
                await createEmployee({
                    variables: { createStadiumEmploymentInput: input },
                });
            }
            toast.success(t('SuccessMessage'));
            methods.reset();
            handleClose?.();
            refetch();
        } catch (error: unknown) {
            getErrorMessage(error as ApolloError);
        }
    };

    const navigate = useNavigate();

    return (
        <Form methods={methods} onSubmit={handleSubmit} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Employees')}</Typography>
                    <Typography>{t('ViewCurrentEmployees')}</Typography>
                </Column>
                <Button variant="contained" onClick={handleOpen}>
                    {t(visibility === 'create' ? 'Close' : 'AddEmployee')}
                </Button>
            </Row>
            <Container visibilityLeft={!!visibility} flexLeft={3} flexRight={2}>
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
                                    if (id) navigate(`${id}`);
                                }
                            }
                        }}
                        sx={{ cursor: 'pointer' }}
                    >
                        <Table
                            onRowClick={(row) => {
                                navigate(
                                    `/management/employees/${row?.stadium_employment_id}`,
                                );
                            }}
                            count={
                                data?.stadiumEmployments?.pageInfo
                                    ?.totalCount || 0
                            }
                            loading={loading}
                            data={data?.stadiumEmployments?.data || []}
                            columns={[
                                {
                                    type: 'text',
                                    header: t('LastName'),
                                    field: 'optional_last_name',
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    sortable: true,
                                },
                                {
                                    type: 'text',
                                    header: t('FirstName'),
                                    field: 'optional_name',
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    sortable: true,
                                },
                                {
                                    type: 'text',
                                    header: t('Role'),
                                    field: 'stadium_role',
                                    headerAlign: 'start',
                                    cellAlign: 'start',
                                    format: (value) => value?.name || '-',
                                },
                                {
                                    type: 'text',
                                    header: t('Salary'),
                                    field: 'salary',
                                    headerAlign: 'center',
                                    cellAlign: 'center',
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
                                        ),
                                },
                                {
                                    type: 'actions',
                                    header: t('Actions'),
                                    field: 'stadium_employment_id',
                                    headerAlign: 'end',
                                    cellAlign: 'end',
                                    getActions: (row) => [
                                        {
                                            icon:
                                                row.stadium_employment_id ===
                                                    selectedEmployee?.stadium_employment_id &&
                                                visibility === 'edit' ? (
                                                    <ClearIcon />
                                                ) : (
                                                    <Svgs.Edit />
                                                ),
                                            onClick: () => {
                                                if (
                                                    selectedEmployee?.stadium_employment_id ===
                                                        row.stadium_employment_id &&
                                                    visibility === 'edit'
                                                ) {
                                                    setSelectedEmployee(null);
                                                    setVisibility(false);
                                                } else {
                                                    setSelectedEmployee(row);
                                                    setVisibility('edit');
                                                    methods.reset({
                                                        type: row?.user_id
                                                            ? 'Internal'
                                                            : 'External',
                                                        email:
                                                            row?.employee?.email
                                                                ?.email_value ||
                                                            row?.optional_email ||
                                                            '',
                                                        firstName:
                                                            row?.optional_name ||
                                                            '',
                                                        lastName:
                                                            row?.optional_last_name ||
                                                            '',
                                                        phoneNumber:
                                                            row?.optional_phone_number ||
                                                            '+216',
                                                        roleId:
                                                            row?.stadium_role_id ||
                                                            '',
                                                        salary:
                                                            row?.salary?.toString() ||
                                                            '',
                                                        userId:
                                                            row?.user_id ||
                                                            undefined,
                                                    });
                                                }
                                            },
                                            tooltip: t('Edit'),
                                        },
                                        {
                                            icon: <Svgs.Trash />,
                                            onClick: () =>
                                                confirmDeleteEmployee(row),
                                            tooltip: t('Delete'),
                                        },
                                    ],
                                },
                            ]}
                        />
                    </Box>
                </Column>
                <Paper
                    sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                >
                    <Typography>
                        {selectedEmployee
                            ? t('EditEmployee')
                            : t('AddEmployee')}
                    </Typography>
                    <Column gap={2}>
                        <Row>
                            <RadioGroup
                                disabled={!!selectedEmployee?.user_id}
                                rules={{ required: true }}
                                row
                                name="type"
                                data={['Internal', 'External']}
                                getOptionLabel={(item) => t(item)}
                                getOptionValue={(item) => item}
                            />
                        </Row>
                        <Row>
                            <Select
                                variant="outlined"
                                sx={{
                                    borderRadius: '8px',
                                    height: '45px',
                                }}
                                required={isInternal}
                                name="roleId"
                                data={
                                    roleData?.stadiumRoles?.data?.map(
                                        (role) => ({
                                            value: role.stadium_role_id,
                                            label: role.name,
                                        }),
                                    ) || []
                                }
                                label={t('SelectRole')}
                                getOptionLabel={(option) => option.label}
                                getOptionValue={(option) => option.value}
                                size="small"
                            />
                        </Row>
                        <Input
                            type="email"
                            name="email"
                            size="small"
                            placeholder={t('EnterEmail')}
                            required
                        />
                        {isInternal && notFound && (
                            <Typography>{t('UserNotFound')}</Typography>
                        )}
                        <Row gap={1}>
                            <Input
                                disabled={isInternal}
                                type="text"
                                name="lastName"
                                size="small"
                                placeholder={t('EnterLastName')}
                                required
                            />
                            <Input
                                disabled={isInternal}
                                type="text"
                                name="firstName"
                                size="small"
                                placeholder={t('EnterFirstName')}
                                required
                            />
                        </Row>
                        <Row gap={2}>
                            <InputPhone
                                noHelperTextSpace
                                name="phoneNumber"
                                required
                                variant="outlined"
                                fullWidth
                                size="small"
                            />
                        </Row>

                        <Input
                            type="string"
                            name="salary"
                            size="small"
                            placeholder={t('EnterSalary')}
                            required
                        />
                    </Column>
                    <Row justifyContent="space-between" gap={1}>
                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => {
                                methods.reset();
                                handleClose();
                            }}
                        >
                            {t('Cancel')}
                        </Button>
                        <Button
                            fullWidth
                            variant="contained"
                            type="submit"
                            loading={loadingCreate || loadingUpdate}
                        >
                            {t('Submit')}
                        </Button>
                    </Row>
                </Paper>
            </Container>
            <ModalConfirmation
                title={t('DeleteEmployee')}
                message={t('AreYouSureToDeleteEmployee')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteEmployee}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
            />
        </Form>
    );
};
