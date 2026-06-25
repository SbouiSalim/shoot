import { useState } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import ClearIcon from '@mui/icons-material/Clear';
import { Paper, Typography } from '@mui/material';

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
    Table,
} from '@/components';
import { Svgs } from '@/constants';
import {
    StadiumEmploymentsQuery,
    useCoachesQuery,
    useCreateCoachMutation,
    useDeleteStadiumEmploymentMutation,
    useGetUsersQuery,
    useUpdateCoachMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';
import { ApolloError } from '@apollo/client';

import moment from 'moment';
import { toast } from 'sonner';

const perPage = 10;

export const Coaches = () => {
    const { t } = useTranslation('Employees');
    const navigate = useNavigate();
    const methods = useForm<FormProps>({
        defaultValues: {
            email: '',
            firstName: '',
            lastName: '',
            salary: '',
            isActive: true,
            phoneNumber: '',
            userId: '',
            type: '',
        },
    });

    const {
        page = 1,
        limit = perPage,
        query,
        sortField,
        sortOrder,
    } = useQueryParams();

    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedCoach, setSelectedCoach] = useState<
        StadiumEmploymentsQuery['stadiumEmployments']['data'][0] | null
    >(null);
    const [visibility, setVisibility] = useState<false | 'create' | 'edit'>(
        false,
    );
    const [notFound, setNotFound] = useState(false);

    const { data, loading, refetch } = useCoachesQuery({
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            stadiumEmploymentFindOptionsInput: {
                searchOption: query && {
                    fields: ['optional_name', 'optional_last_name'],
                    value: query,
                },
                sortOption:
                    sortField && sortOrder
                        ? {
                              field: sortField,
                              order: sortOrder,
                          }
                        : undefined,
            },
        },
    });
    const isInternal =
        useWatch({ control: methods.control, name: 'type' }) === 'Internal';

    const email = useWatch({ control: methods.control, name: 'email' });

    const [deleteCoach] = useDeleteStadiumEmploymentMutation();
    const [updateCoach, { loading: loadingUpdate }] = useUpdateCoachMutation();
    const [createCoach, { loading: loadingCreate }] = useCreateCoachMutation();

    const handleOpen = () => {
        methods.reset({
            email: '',
            firstName: '',
            lastName: '',
            salary: '',
            isActive: true,
            phoneNumber: '',
            userId: '',
            type: '',
        });
        setSelectedCoach(null);
        visibility === 'create'
            ? setVisibility(false)
            : setVisibility('create');
    };
    const handleClose = () => {
        setVisibility(false);
    };

    const confirmDeleteCoach = (
        Emp: StadiumEmploymentsQuery['stadiumEmployments']['data'][0],
    ) => {
        setSelectedCoach(Emp);
        setDeleteModalOpen(true);
    };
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
    const onEdit =
        (Emp: StadiumEmploymentsQuery['stadiumEmployments']['data'][0]) =>
        (e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            if (
                selectedCoach?.stadium_employment_id ===
                    Emp.stadium_employment_id &&
                visibility === 'edit'
            ) {
                setSelectedCoach(null);
                setVisibility(false);
            } else {
                setSelectedCoach(Emp);
                setVisibility('edit');
                methods.reset({
                    email:
                        Emp?.employee?.email?.email_value ||
                        Emp?.optional_email ||
                        '',
                    firstName: Emp?.optional_name || '',
                    lastName: Emp?.optional_last_name || '',
                    phoneNumber: Emp?.optional_phone_number || '',
                    salary: Emp?.salary?.toString() || '',
                    userId: Emp?.user_id || undefined,
                    type: Emp?.user_id ? 'Internal' : 'External',
                });
            }
        };

    const handleDeleteCoach = async () => {
        if (selectedCoach) {
            try {
                await deleteCoach({
                    variables: {
                        uniqueInput: {
                            id: selectedCoach.stadium_employment_id,
                        },
                    },
                });
                toast.success(t('CoachDeletedSuccessfully'));
                refetch();
            } catch (error: unknown) {
                getErrorMessage(error as ApolloError);
            } finally {
                setDeleteModalOpen(false);
            }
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
                salary: Number(data.salary),
                user_id: data.userId || undefined,
            };
            if (selectedCoach) {
                await updateCoach({
                    variables: {
                        updateStadiumEmploymentInput: {
                            ...input,
                            stadium_employment_id:
                                selectedCoach.stadium_employment_id,
                        },
                    },
                });
            } else {
                await createCoach({
                    variables: { createStadiumEmploymentInput: input },
                });
            }
            toast.success(t('SuccessMessage'));
            methods.reset({
                email: '',
                firstName: '',
                lastName: '',
                salary: '',
                isActive: true,
                phoneNumber: '',
                userId: '',
                type: '',
            });
            handleClose?.();
            refetch();
        } catch (error: unknown) {
            getErrorMessage(error as ApolloError);
        }
    };

    return (
        <Form methods={methods} onSubmit={handleSubmit} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Coaches')}</Typography>
                    <Typography>{t('ViewCurrentCoaches')}</Typography>
                </Column>
                <Button variant="contained" onClick={handleOpen}>
                    {t(visibility === 'create' ? 'Close' : 'AddCoach')}
                </Button>
            </Row>
            <Container visibilityLeft={!!visibility} flexLeft={3} flexRight={2}>
                <Column gap={3}>
                    <BoxSearch>
                        <Column gap={1} flex={3}>
                            <Search />
                        </Column>
                    </BoxSearch>
                    <Table
                        data={data?.coaches?.data || []}
                        count={data?.coaches?.pageInfo?.totalCount || 0}
                        loading={loading}
                        onRowClick={(row) => {
                            navigate(
                                `/academies/coaches/${row?.stadium_employment_id}`,
                            );
                        }}
                        columns={[
                            {
                                type: 'text',
                                header: t('LastName'),
                                field: 'optional_last_name',
                                format: (value) => value || '-',
                            },
                            {
                                type: 'text',
                                header: t('FirstName'),
                                field: 'optional_name',
                                sortable: true,
                                format: (value) => value || '-',
                            },
                            {
                                type: 'text',
                                header: t('Phone'),
                                field: 'optional_phone_number',
                                headerAlign: 'center',
                                cellAlign: 'center',
                                format: (value) => value || '-',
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
                                headerAlign: 'center',
                                cellAlign: 'center',
                                format: (value) =>
                                    moment(value).format('YYYY-MM-DD HH:mm'),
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
                                                selectedCoach?.stadium_employment_id &&
                                            visibility === 'edit' ? (
                                                <ClearIcon />
                                            ) : (
                                                <Svgs.Edit />
                                            ),
                                        onClick: () => {
                                            const syntheticEvent = {
                                                stopPropagation: () => {},
                                                preventDefault: () => {},
                                                nativeEvent: new MouseEvent(
                                                    'click',
                                                ),
                                            } as React.MouseEvent<HTMLButtonElement>;
                                            onEdit(row)(syntheticEvent);
                                        },
                                        tooltip: t('Edit'),
                                    },
                                    {
                                        icon: <Svgs.Trash />,
                                        onClick: () => confirmDeleteCoach(row),
                                        tooltip: t('Delete'),
                                    },
                                ],
                            },
                        ]}
                    />
                </Column>
                <Paper
                    sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                >
                    <Typography>
                        {selectedCoach ? t('EditEmployee') : t('AddEmployee')}
                    </Typography>
                    <Column gap={2}>
                        <Row>
                            <RadioGroup
                                disabled={!!selectedCoach?.user_id}
                                rules={{ required: true }}
                                row
                                name="type"
                                data={['Internal', 'External']}
                                getOptionLabel={(item) => t(item)}
                                getOptionValue={(item) => item}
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
                            Submit
                        </Button>
                    </Row>
                </Paper>
            </Container>
            <ModalConfirmation
                title={t('DeleteCoach')}
                message={t('AreYouSureToDeleteCoach')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteCoach}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
            />
        </Form>
    );
};
