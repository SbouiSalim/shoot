import { useState } from 'react';

import { useForm } from 'react-hook-form';

import SearchIcon from '@mui/icons-material/Search';
import { Box, IconButton, Paper, Typography } from '@mui/material';

import { itemProps } from './types';

import {
    Column,
    DataTable,
    Form,
    Input,
    ModalConfirmation,
    Row,
    RowDataTable,
} from '@/components';
import { Svgs } from '@/constants';
import { useGetUsersQuery } from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTheme, useTranslation } from '@/hooks';

import { useDeleteUserMutation } from '../../../../graphql/types';

import moment from 'moment';
import { toast } from 'sonner';

const perPage = 10;
const Users = () => {
    const { t } = useTranslation('Users');
    const [page, setPage] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

    const { data, loading } = useGetUsersQuery({
        fetchPolicy: 'cache-and-network',
        variables: { paginationInput: { page: page, limit: perPage } },
    });
    const [deleteUserMutation] = useDeleteUserMutation();

    const handleDeleteUser = () => {
        if (selectedEventId) {
            deleteUserMutation({
                variables: { input: { id: selectedEventId } },
                onCompleted: () => {
                    toast.success('User deleted successfully');
                    setModalOpen(false);
                },
                onError: (error) => {
                    setModalOpen(false);
                    getErrorMessage(error);
                },
            });
        }
    };
    const handleChange = (value: number) => {
        setPage(value);
    };
    const ShowModal = (userId: string) => {
        setSelectedEventId(userId);
        setModalOpen(true);
    };

    const renderItem = ({ item }: { item: itemProps }) => (
        <RowDataTable
            key={item.user_id}
            defaultPointer
            fields={[
                {
                    type: 'text',
                    label: item?.user_id,
                },
                {
                    type: 'text',
                    label: item?.first_name,
                },
                {
                    type: 'text',
                    label: item?.last_name,
                },
                {
                    type: 'text',
                    label: item?.email.email_value,
                },
                {
                    type: 'text',
                    label: item?.email.is_validated
                        ? t('Active')
                        : t('Inactive'),
                },
                {
                    type: 'text',
                    label: moment(item?.created_at).format(
                        'YYYY-MM-DD HH:mm:ss',
                    ),
                },
                {
                    type: 'reactNode',
                    node: (
                        <Row>
                            {/* <IconButton
                                onClick={(e) => {
                                    e.stopPropagation();
                                }}
                            >
                                <Svgs.Edit />
                            </IconButton> */}
                            <IconButton onClick={() => ShowModal(item.user_id)}>
                                <Svgs.Trash />
                            </IconButton>
                        </Row>
                    ),
                },
            ]}
        />
    );
    const { theme } = useTheme();
    const methods = useForm({
        defaultValues: {
            search: '',
        },
    });
    return (
        <Form gap={3} Column methods={methods}>
            <Column gap={2}>
                <Typography variant="h6">Users list</Typography>
                <Typography>View your current users in the app</Typography>
            </Column>

            <Paper
                sx={{
                    display: 'flex',
                    background: theme.palette.background.paper,
                    flexWrap: 'wrap',
                    width: 'auto',
                }}
            >
                <Column gap={1} flex={1}>
                    <Typography>{t('SearchUser')}</Typography>
                    <Input
                        fullWidth
                        type="text"
                        name="search"
                        placeholder={t('Search')}
                        startAdornment={
                            <SearchIcon sx={{ marginInlineEnd: 1 }} />
                        }
                        borderRadius={'8px'}
                        sx={{
                            ' & fieldset.MuiOutlinedInput-notchedOutline': {
                                border: '1px solid #303030',
                            },
                            '& .MuiInputBase-input': {
                                padding: '10px 14px',
                            },
                        }}
                    />
                </Column>
            </Paper>
            <Box>
                <DataTable
                    columns={[
                        { id: 'id', label: t('ID'), align: 'start' },
                        {
                            id: 'reservation',
                            label: t('FirstName'),
                            align: 'start',
                        },
                        {
                            id: 'amount_paid',
                            label: t('LastName'),
                            align: 'start',
                        },
                        {
                            id: 'amount_paid',
                            label: t('Email'),
                            align: 'start',
                        },
                        {
                            id: 'amount_paid',
                            label: t('Status'),
                            align: 'start',
                        },
                        { id: 'date', label: 'Date', align: 'start' },
                        {
                            id: 'reserved_by',
                            label: t('Actions'),
                            align: 'start',
                        },
                    ]}
                    onChangePage={handleChange}
                    loading={loading}
                    data={data?.users?.data || []}
                    renderItem={renderItem}
                    limit={perPage}
                    pageCount={data?.users?.pageInfo?.pageCount}
                    rowCount={2}
                    page={page}
                />
                <ModalConfirmation
                    title="Delete user"
                    message="Are you sure you want to delete this ? This action cannot be undone."
                    textButtonLeft="Cancel"
                    textButtonRight="Delete"
                    onClickLeft={() => setModalOpen(false)}
                    onClickRight={handleDeleteUser}
                    handleClose={() => setModalOpen(false)}
                    open={modalOpen}
                    isDelete={true}
                />
            </Box>
        </Form>
    );
};

export default Users;
