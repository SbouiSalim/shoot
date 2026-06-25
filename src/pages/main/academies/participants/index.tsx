import { useState } from 'react';

import { useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import { Paper, Typography } from '@mui/material';
import { ClearIcon } from '@mui/x-date-pickers';

import { FormProps, ItemProps } from './types';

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
import { Filter } from '@/components/Commons/filter';
import { ColumnConfig } from '@/components/Commons/Table/types';
import { Svgs } from '@/constants';
import {
    AcademyParticipantsQuery,
    useAcademyGroupsQuery,
    useAcademyParticipantsQuery,
    useDeleteAcademyParticipantMutation,
} from '@/graphql/types';
import { getErrorMessage, getStatusColor } from '@/helpers';
import { getTextStatusColor } from '@/helpers/text_status';
import { useQueryParams, useTheme, useTranslation } from '@/hooks';

import FormParticipant from './form';

import moment from 'moment';
import { toast } from 'sonner';

const defaultValues: FormProps = {
    academy_group_id: '',
    academy_guardian_id: '',
    birth_date: new Date() || null,
    gender: 'MALE',
    special_price_type: 'DISABLED',
    name: '',
    image: '',
    special_price: '',
    status: 'ACTIVE',
    academy_guardian_id_Search: '',
    last_name: '',
};

export const Participants = () => {
    const { t } = useTranslation('Participants');
    const { darkMode } = useTheme();
    const navigate = useNavigate();
    const methods = useForm({ defaultValues });

    const {
        page = 1,
        limit = 10,
        query,
        sortField,
        sortOrder = 'desc',
        status,
        group,
    } = useQueryParams();

    const [visibility, setVisibility] = useState<'create' | 'edit' | false>(
        false,
    );
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedParticipant, setSelectedParticipant] =
        useState<ItemProps>(null);

    const { data: groupsData } = useAcademyGroupsQuery();
    const [idParticipant, setIdParticipant] = useState<string>('');

    const { data, loading, refetch } = useAcademyParticipantsQuery({
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            academyParticipantFindOptionsInput: {
                searchOption: query && {
                    fields: ['name', 'last_name'],
                    value: query,
                },
                filterOptions: [
                    {
                        field: 'status',
                        values: status?.split(','),
                    },

                    {
                        field: 'academy_group_id',
                        values: group?.split(','),
                    },
                ],
                sortOption: sortField && {
                    field: sortField,
                    order: sortOrder,
                },
            },
        },
    });

    const [deleteAcademyParticipant] = useDeleteAcademyParticipantMutation();

    const onAdd = () => {
        setSelectedParticipant(null);
        setVisibility((prev) => (prev === 'create' ? false : 'create'));
        methods.reset({ ...defaultValues });
    };
    const onEdit = (participant: ItemProps) => {
        if (
            visibility === 'edit' &&
            selectedParticipant?.academy_participant_id ===
                participant?.academy_participant_id
        ) {
            setSelectedParticipant(null);
            setVisibility(false);
            methods.reset();
        } else {
            methods.reset({
                academy_group_id: participant?.academy_group_id || '',
                academy_guardian_id: participant?.academy_guardian_id ?? undefined,
                birth_date: participant?.birth_date
                    ? new Date(participant.birth_date)
                    : undefined,
                gender: participant?.gender,
                name: participant?.name || '',
                last_name: participant?.last_name || '',
                image: participant?.image?.url || '',
                special_price: participant?.special_price?.toString() || '',
                status: participant?.status || '',
                special_price_type: participant?.special_price_type,
            });
            setVisibility('edit');
            setSelectedParticipant(participant);
        }
    };

    const onClose = () => {
        setVisibility(false);
        setSelectedParticipant(null);
        methods.reset(defaultValues);
    };

    const confirmDeleteParticipant = (participantId: string) => {
        setIdParticipant(participantId);
        setDeleteModalOpen(true);
    };
    const columns: ColumnConfig<
        AcademyParticipantsQuery['academyParticipants']['data'][0]
    >[] = [
        {
            type: 'image',
            header: t('Photo'),
            field: 'image',
            valueKey: 'url',
            width: 40,
            height: 40,
        },
        {
            type: 'text',
            header: t('LastName'),
            field: 'last_name',
            format: (value) => value || '-',
            sortable: true,
        },
        {
            type: 'text',
            header: t('FirstName'),
            field: 'name',
            sortable: true,
            format: (value) => value || '-',
        },
        {
            type: 'text',
            header: t('ParentLastName'),
            field: 'academy_guardian',
            minWidth: 100,
            sortKey: 'guardian_last_name',
            sortable: true,
            format: (value) => value?.last_name || '-',
        },
        {
            type: 'text',
            header: t('ParentFirstName'),
            field: 'academy_guardian',
            minWidth: 100,
            sortKey: 'guardian_name',
            sortable: true,
            format: (value) => value?.first_name || '-',
        },
        {
            type: 'text',
            header: t('BirthDate'),
            field: 'birth_date',
            sortable: true,
            minWidth: 100,
            format: (value) => moment(value).format('DD/MM/YYYY') || '-',
        },
        {
            type: 'text',
            header: t('Phone'),
            direction: 'ltr',
            headerAlign: 'center',
            cellAlign: 'center',
            format: (value) => value?.academy_guardian?.phone || '-',
        },
        {
            type: 'status',
            header: t('Status'),
            field: 'status',
            headerAlign: 'center',
            sortable: true,
            cellAlign: 'center',
            format: (value) => t(value),
            getColor: (value) => getStatusColor(value),
            getTextColor: (value) => getTextStatusColor(value),
            getBorderRadius: () => 16,
            minWidth: 100,
            variant: 'filled',
        },
        {
            type: 'actions',
            header: t('Actions'),
            field: 'academy_participant_id',
            headerAlign: 'end',
            cellAlign: 'end',
            getActions: (row) => [
                {
                    icon:
                        row.academy_participant_id ===
                            selectedParticipant?.academy_participant_id &&
                        visibility === 'edit' ? (
                            <ClearIcon />
                        ) : (
                            <Svgs.Edit fill={darkMode ? '#F2F2F2' : 'black'} />
                        ),
                    onClick: () => {
                        onEdit(row);
                    },
                    tooltip: t('Edit'),
                },
                {
                    icon: <Svgs.Trash />,
                    onClick: () =>
                        confirmDeleteParticipant(row.academy_participant_id),
                    tooltip: t('Delete'),
                },
            ],
        },
    ];
    const handleDeleteParticipant = () => {
        if (idParticipant) {
            deleteAcademyParticipant({
                variables: {
                    uniqueInput: {
                        id: idParticipant,
                    },
                },
                onCompleted: () => {
                    setDeleteModalOpen(false);
                    toast.success(t('ParticipantDeletedSuccessfully'));
                    setDeleteModalOpen(false);
                    refetch();
                    setIdParticipant('');
                },
                onError: (error) => getErrorMessage(error),
            });
        }
    };

    return (
        <Form methods={methods} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Participants')}</Typography>
                    <Typography>{t('ViewCurrentParticipants')}</Typography>
                </Column>
                <Button variant="contained" onClick={onAdd}>
                    {visibility === 'create' ? t('Close') : t('AddParticipant')}
                </Button>
            </Row>
            <Column gap={3}>
                <Column gap={1} flex={3}>
                    <Paper>
                        <Row gap={2}>
                            <Search />
                            <Filter
                                items={[
                                    {
                                        type: 'checkbox',
                                        name: 'status',
                                        label: t('Status'),
                                        options: [
                                            {
                                                label: t('ACTIVE'),
                                                value: 'ACTIVE',
                                            },
                                            {
                                                label: t('INACTIVE'),
                                                value: 'INACTIVE',
                                            },
                                            {
                                                label: t('BLOCKED'),
                                                value: 'BLOCKED',
                                            },
                                        ],
                                    },
                                    {
                                        type: 'autocomplete',
                                        multiple: true,
                                        name: 'group',
                                        label: t('Group'),
                                        defaultValue:
                                            typeof group === 'string'
                                                ? [group]
                                                : group || [],
                                        options:
                                            groupsData?.academyGroups?.data?.map(
                                                (group) => ({
                                                    label: group.name || '',
                                                    value: group.academy_group_id,
                                                }),
                                            ) ?? [],
                                    },
                                ]}
                            />
                        </Row>
                    </Paper>
                </Column>
                <Container
                    visibilityLeft={!!visibility}
                    flexLeft={5}
                    flexRight={4}
                >
                    <Table
                        data={data?.academyParticipants?.data || []}
                        count={
                            data?.academyParticipants?.pageInfo?.totalCount || 0
                        }
                        loading={loading}
                        onRowClick={(row) => {
                            navigate(
                                `/academies/participants/${row?.academy_participant_id}`,
                            );
                        }}
                        columns={columns}
                    />
                    <FormParticipant
                        Visibility={visibility}
                        handleClose={onClose}
                        participant={selectedParticipant}
                        refetch={refetch}
                    />
                </Container>
            </Column>
            <ModalConfirmation
                title={t('DeleteParticipant')}
                message={t('AreYouSureToDeleteParticipant')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteParticipant}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
            />
        </Form>
    );
};

export default Participants;
