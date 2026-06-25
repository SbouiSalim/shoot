import { useState } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import SearchIcon from '@mui/icons-material/Search';
import { Box, Paper, Typography } from '@mui/material';

import { StadiumStatus } from './styles';

import { ItemProp } from './types';

import {
    Column,
    DataTable,
    Form,
    Input,
    Row,
    RowDataTable,
    Select,
} from '@/components';
import { useGetStadiumsQuery } from '@/graphql/types';
import { useTranslation } from '@/hooks';

const perPage = 10;
const AdminStadiums = () => {
    const methods = useForm({
        defaultValues: {
            search: '',
            status: 'ACTIVE',
        },
    });
    const { control } = methods;

    const dataWatch = useWatch({ control });

    const navigate = useNavigate();
    const { t } = useTranslation('Stadiums');
    const [page, setPage] = useState(1);
    const { data, loading } = useGetStadiumsQuery({
        fetchPolicy: 'cache-and-network',
        variables: {
            paginationInput: { page: page, limit: perPage },

            stadiumFindOptionsInput: {
                searchOption: dataWatch.search
                    ? {
                          fields: ['email', 'name', 'phone'],
                          value: dataWatch.search,
                      }
                    : undefined,

                filterOption: dataWatch.status
                    ? {
                          field: 'status',
                          values: [dataWatch.status],
                      }
                    : undefined,
            },
        },
    });
    const handleChange = (value: number) => {
        setPage(value);
    };

    const renderItem = ({ item }: { item: ItemProp }) => (
        <RowDataTable
            key={item.stadium_id}
            onClickItemRow={() => {
                navigate(`/admin/stadiums/${item.stadium_id}`);
            }}
            fields={[
                {
                    type: 'text',
                    label: item?.stadium_id || '-',
                },
                { type: 'text', label: item?.name || '-' },
                { type: 'text', label: item?.email || '-' },
                { type: 'text', label: item?.number || '-' },
                {
                    type: 'reactNode',
                    node: (
                        <Row justifyContent="start">
                            <StadiumStatus status={item?.status}>
                                {t(item.status)}
                            </StadiumStatus>
                        </Row>
                    ),
                },
            ]}
        />
    );

    return (
        <Form gap={3} Column methods={methods}>
            <Column gap={2}>
                <Typography variant="h6">{t('Stadiums')}</Typography>
                <Typography>{t('ViewCurrentStadiums')}</Typography>
            </Column>
            <Paper
                sx={{
                    display: 'flex',
                    gap: 2,
                    flexWrap: 'wrap',
                }}
            >
                <Column gap={1}>
                    <Typography>{t('SearchStadium')}</Typography>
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
                <Column flex={1} gap={1}>
                    <Typography>{t('Status')}</Typography>
                    <Select
                        data={[
                            {
                                value: 'ACTIVE',
                                label: t('ACTIVE'),
                                color: '#12B76A', // Green
                            },
                            {
                                value: 'BLOCKED',
                                label: t('BLOCKED'),
                                color: 'red',
                            },
                            {
                                value: 'IN_REVIEW',
                                label: t('IN_REVIEW'),
                                color: 'orange',
                            },
                            {
                                value: 'PENDING',
                                label: t('PENDING'),
                                color: 'blue',
                            },
                            {
                                value: 'REJECTED',
                                label: t('REJECTED'),
                                color: 'purple',
                            },
                            {
                                value: 'UPDATE_REQUESTED',
                                label: t('UPDATE_REQUESTED'),
                                color: 'yellow',
                            },
                        ]}
                        sx={{
                            minWidth: '250px',
                            ' & fieldset.MuiOutlinedInput-notchedOutline': {
                                border: '1px solid  #303030',
                            },
                            height: '44px',
                            borderRadius: '8px',
                        }}
                        getOptionLabel={(item) => item.label}
                        getOptionValue={(item) => item.value}
                        name="status"
                        defaultValue={1}
                        circleIcon
                    />
                </Column>
            </Paper>
            <Box>
                <DataTable
                    columns={[
                        {
                            id: 'stadium_id',
                            label: t('Stadium_id'),
                            align: 'start',
                        },
                        { id: 'name', label: t('Name'), align: 'start' },
                        { id: 'email', label: t('Email'), align: 'start' },
                        { id: 'number', label: t('Number'), align: 'start' },
                        { id: 'status', label: t('Status'), align: 'start' },
                    ]}
                    loading={loading}
                    data={data?.stadiums?.data || []}
                    renderItem={renderItem}
                    onChangePage={handleChange}
                    limit={perPage}
                    page={page}
                    pageCount={data?.stadiums.pageInfo.pageCount}
                    rowCount={data?.stadiums?.data?.length}
                />
            </Box>
        </Form>
    );
};

export default AdminStadiums;
