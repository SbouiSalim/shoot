import { useNavigate } from 'react-router-dom';

import { ParticipantsProps } from './types';

import { Column, Search, Table } from '@/components';
import { getStatusColor } from '@/helpers';
import { getTextStatusColor } from '@/helpers/text_status';
import { useTranslation } from '@/hooks';

import moment from 'moment';

interface Participant {
    academy_participant_id: string;
    image?: {
        url: string;
    };
    last_name?: string;
    name?: string;
    academy_guardian?: {
        first_name?: string;
        last_name?: string;
        phone?: string;
    };
    birth_date?: string;
    status: string;
}

export const Participants = ({ data, loading, count }: ParticipantsProps) => {
    const { t } = useTranslation('Participants');
    const navigate = useNavigate();

    return (
        <Column gap={3}>
            <Table<Participant>
                data={data}
                loading={loading}
                onRowClick={(row) =>
                    navigate(
                        `/academies/participants/${row?.academy_participant_id}`,
                    )
                }
                title={t('Participants')}
                search={<Search Index={1} />}
                columns={[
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
                        format: (value: string) => value || '-',
                        sortable: true,
                    },
                    {
                        type: 'text',
                        header: t('FirstName'),
                        field: 'name',
                        sortable: true,
                        format: (value: string) => value || '-',
                    },
                    {
                        type: 'text',
                        header: t('ParentLastName'),
                        field: 'academy_guardian',
                        minWidth: 100,
                        sortKey: 'guardian_last_name',
                        sortable: true,
                        format: (value: Participant['academy_guardian']) =>
                            value?.last_name || '-',
                    },
                    {
                        type: 'text',
                        header: t('ParentFirstName'),
                        field: 'academy_guardian',
                        minWidth: 100,
                        sortKey: 'guardian_name',
                        sortable: true,
                        format: (value: Participant['academy_guardian']) =>
                            value?.first_name || '-',
                    },
                    {
                        type: 'text',
                        header: t('BirthDate'),
                        field: 'birth_date',
                        sortable: true,
                        minWidth: 100,
                        format: (value: string) =>
                            moment(value).format('DD/MM/YYYY') || '-',
                    },
                    {
                        type: 'text',
                        header: t('Phone'),
                        direction: 'ltr',
                        headerAlign: 'center',
                        cellAlign: 'center',
                        format: (value: Participant) =>
                            value?.academy_guardian?.phone || '-',
                    },
                    {
                        type: 'status',
                        header: t('Status'),
                        field: 'status',
                        headerAlign: 'center',
                        sortable: true,
                        cellAlign: 'center',
                        format: (value: string) => t(value),
                        getColor: (value: string) => getStatusColor(value),
                        getTextColor: (value) => getTextStatusColor(value),
                        getBorderRadius: () => 16,
                        minWidth: 100,
                        variant: 'filled',
                    },
                ]}
                count={count}
                Index={1}
            />
        </Column>
    );
};

export default Participants;
