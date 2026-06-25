import { useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ClearIcon from '@mui/icons-material/Clear';
import { Box, Paper, Typography } from '@mui/material';

import {
    BackButton,
    Button,
    Column,
    Container,
    Form,
    Label,
    ModalConfirmation,
    Row,
    Table,
} from '@/components';
import { Svgs } from '@/constants';
import {
    GetBillsByEmployeeQuery,
    PaymentStatusEnum,
    StadiumBillTypeEnum,
    useCreateStadiumBillMutation,
    useDeleteStadiumBillMutation,
    useGetBillsByEmployeeQuery,
    useUpdateStadiumBillMutation,
} from '@/graphql/types';
import {
    formatNames,
    getErrorMessage,
    getStatusColor,
    getTextStatusColor,
} from '@/helpers';
import { useQueryParams, useTranslation } from '@/hooks';
import { ApolloError } from '@apollo/client';

import { SideForm } from '../../bills/form';

import moment from 'moment';
import { toast } from 'sonner';

const perPage = 10;

export const Employee = () => {
    const { id } = useParams();
    const { t } = useTranslation('Employees');
    const navigate = useNavigate();
    const { page = 1, limit = perPage } = useQueryParams();
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedBill, setSelectedBill] = useState<
        GetBillsByEmployeeQuery['stadiumBills']['data'][0] | null
    >(null);
    const [visibility, setVisibility] = useState<'create' | 'edit' | false>(
        false,
    );

    const { data, loading, refetch } = useGetBillsByEmployeeQuery({
        variables: {
            ID: id ?? '',
            paginationInput: { limit: Number(limit), page: Number(page) },
        },
    });

    const methods = useForm<{
        amount_to_pay: number | null;
        payment_status: PaymentStatusEnum | null;
        month: Date | null;
        year: Date | null;
        type: StadiumBillTypeEnum;
    }>({
        defaultValues: { amount_to_pay: null, payment_status: 'PAID' },
    });
    const [deleteBill] = useDeleteStadiumBillMutation();
    const [updateBill, { loading: loadingUpdate }] =
        useUpdateStadiumBillMutation();
    const [createBill, { loading: loadingCreate }] =
        useCreateStadiumBillMutation();

    const confirmDeleteBill = (
        Emp: GetBillsByEmployeeQuery['stadiumBills']['data'][0],
    ) => {
        setSelectedBill(Emp);
        setDeleteModalOpen(true);
    };
    const handleDeleteBill = async () => {
        if (selectedBill) {
            try {
                await deleteBill({
                    variables: {
                        uniqueInput: {
                            id: selectedBill.stadium_bill_id,
                        },
                    },
                });
                toast.success(t('BillDeletedSuccessfully'));
                refetch();
            } catch (error: unknown) {
                getErrorMessage(error as ApolloError);
            } finally {
                setDeleteModalOpen(false);
            }
        }
    };
    const onAdd = () => {
        if (visibility === 'create') {
            setVisibility(false);
            setSelectedBill(null);
        } else {
            setVisibility('create');
            setSelectedBill(null);
            methods.reset();
        }
    };

    const onEdit =
        (bill: GetBillsByEmployeeQuery['stadiumBills']['data'][0]) =>
        (e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            if (visibility === 'edit') {
                setSelectedBill(null);
                setVisibility(false);
                methods.reset();
            } else {
                methods.reset({
                    amount_to_pay: +bill?.amount_to_pay,
                    payment_status: bill?.payment_status,
                    month: bill?.month
                        ? new Date(bill.year, bill.month - 1)
                        : null,
                    year: bill?.year ? new Date(bill.year, 0) : null,
                    type: bill?.type,
                });
                setVisibility('edit');
                setSelectedBill(bill);
            }
        };
    const handleSubmit = async (data: {
        amount_to_pay: number;
        payment_status: PaymentStatusEnum | null;
        month: Date;
        year: Date;
        type: StadiumBillTypeEnum;
    }) => {
        try {
            if (selectedBill) {
                await updateBill({
                    variables: {
                        updateStadiumBillInput: {
                            stadium_bill_id: selectedBill.stadium_bill_id,
                            amount_to_pay: +data?.amount_to_pay,
                            payment_status: data?.payment_status,
                            month: data?.month.getMonth() + 1,
                            year: data?.year.getFullYear(),
                        },
                    },
                });
            } else {
                await createBill({
                    variables: {
                        createStadiumBillInput: {
                            stadium_employment_id: id,
                            amount_to_pay: +data?.amount_to_pay,
                            payment_status: data?.payment_status,
                            month: data?.month.getMonth() + 1,
                            year: data?.year.getFullYear(),
                            type: data.type,
                        },
                    },
                });
            }
            toast.success(t('SuccessMessage'));
            setSelectedBill(null);
            setVisibility(false);
            refetch();
        } catch (error: unknown) {
            getErrorMessage(error as ApolloError);
        }
    };

    return (
        <Column gap={3}>
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
            </Row>
            <Column gap={2}>
                <Typography variant="h6">{t('Employee')}</Typography>
                <Paper
                    sx={{
                        display: 'grid',
                        gridTemplateColumns:
                            'repeat( auto-fit, minmax(400px, 1fr) )',
                        gap: 2,
                    }}
                >
                    <Label Title={t('Name')}>
                        {formatNames(
                            data?.stadiumEmployment?.optional_name,
                            data?.stadiumEmployment?.optional_last_name,
                        )}
                    </Label>
                    <Label Title={t('Salary')}>
                        {data?.stadiumEmployment?.salary}
                    </Label>
                    <Label
                        Title={t('CIN')}
                        hide={!data?.stadiumEmployment?.optional_identifier}
                    >
                        {data?.stadiumEmployment?.optional_identifier}
                    </Label>
                    <Label Title={t('Role')}>
                        {data?.stadiumEmployment?.stadium_role?.name || '-'}
                    </Label>
                    <Label Title={t('Phone')} dir="ltr">
                        {data?.stadiumEmployment?.optional_phone_number}
                    </Label>
                </Paper>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        onClick={onAdd}
                        startIcon={
                            visibility === 'create' ? (
                                <ClearIcon />
                            ) : (
                                <AddRoundedIcon />
                            )
                        }
                    >
                        {visibility === 'create' ? t('Close') : t('AddBill')}
                    </Button>
                </Box>
                <Container
                    visibilityLeft={!!visibility}
                    flexLeft={5}
                    flexRight={3}
                >
                    <Table
                        data={data?.stadiumBills?.data || []}
                        count={data?.stadiumBills?.pageInfo?.totalCount || 0}
                        loading={loading}
                        onRowClick={(row) => {
                            navigate(
                                `/academies/coaches/${row?.stadium_bill_id}`,
                            );
                        }}
                        columns={[
                            {
                                type: 'text',
                                header: t('AmountDue'),
                                field: 'amount_to_pay',
                                format: (value) => value || '-',
                            },
                            {
                                type: 'text',
                                header: t('Month/Year'),
                                format: (value) =>
                                    `${value.month}/${value.year}` || '-',
                            },
                            {
                                type: 'text',
                                header: t('Type'),
                                field: 'type',
                                format: (value) => t(value) || '-',
                            },
                            {
                                type: 'status',
                                header: t('Status'),
                                field: 'payment_status',
                                headerAlign: 'center',
                                cellAlign: 'center',
                                format: (value) => t(value),
                                getColor: (value) => getStatusColor(value),
                                getTextColor: (value) =>
                                    getTextStatusColor(value),
                                getBorderRadius: () => 16,
                                minWidth: 100,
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
                                field: 'stadium_bill_id',
                                headerAlign: 'end',
                                cellAlign: 'end',
                                getActions: (row) => [
                                    {
                                        icon:
                                            row.stadium_bill_id ===
                                                selectedBill?.stadium_bill_id &&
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
                                        onClick: () => confirmDeleteBill(row),
                                        tooltip: t('Delete'),
                                    },
                                ],
                            },
                        ]}
                    />
                    <Form
                        methods={methods}
                        onSubmit={handleSubmit}
                        Column
                        gap={3}
                    >
                        <SideForm
                            selected={selectedBill}
                            handleClose={() => {
                                setVisibility(false);
                                setSelectedBill(null);
                            }}
                            loadingCreate={loadingCreate}
                            loadingUpdate={loadingUpdate}
                        />
                    </Form>
                </Container>
            </Column>
            <ModalConfirmation
                title={t('DeleteBill')}
                message={t('AreYouSureToDeleteBill')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteBill}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
            />
        </Column>
    );
};
