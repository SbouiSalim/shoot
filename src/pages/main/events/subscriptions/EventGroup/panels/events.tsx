import { useNavigate } from 'react-router-dom';

import { Typography } from '@mui/material';

import { EventItemProps, EventsProps } from './types';

import { Column, DataTable, Row, RowDataTable } from '@/components';
import { useTranslation } from '@/hooks';

import { StadiumEventStatus } from '../styles';

import moment from 'moment';

const Event = ({
    data,
    loading,
    page,
    onChange,
    perPage,
    count,
}: EventsProps) => {
    const { t } = useTranslation('Events');
    const navigate = useNavigate();
    const columns = [
        { id: 'order_in_group', label: t('Order') },
        { id: 'turf', label: t('Turf') },
        { id: 'status', label: t('Status') },
        { id: 'start', label: t('StartDateTime') },
        { id: 'end', label: t('EndDateTime') },
    ];
    const renderItem = ({ item }: { item: EventItemProps }) => (
        <RowDataTable
            onClickItemRow={() =>
                navigate(`/events/list/${item.stadium_event_id}`)
            }
            key={item.stadium_event_id}
            fields={[
                { label: item?.order_in_group || '-', type: 'text' },
                { label: item?.turf?.name || '-', type: 'text' },
                {
                    type: 'reactNode',
                    node: (
                        <Row justifyContent="start">
                            <StadiumEventStatus
                                status={
                                    item.approval_status === 'CANCELED'
                                        ? item.approval_status
                                        : item?.status
                                }
                            >
                                {item.approval_status === 'CANCELED'
                                    ? t(item.approval_status)
                                    : t(item?.status)}
                            </StadiumEventStatus>
                        </Row>
                    ),
                },
                {
                    label:
                        moment(item?.start_date_time).format(
                            'YYYY-MM-DD HH:mm',
                        ) || '-',
                    type: 'text',
                },
                {
                    label:
                        moment(item?.end_date_time).format(
                            'YYYY-MM-DD HH:mm',
                        ) || '-',
                    type: 'text',
                },
            ]}
        />
    );

    return (
        <Column gap={1}>
            <Typography>{t('Events')}</Typography>
            <DataTable
                columns={columns}
                loading={loading}
                data={data}
                renderItem={renderItem}
                limit={perPage}
                pageCount={count}
                page={page}
                onChangePage={onChange}
            />
        </Column>
    );
};

export default Event;
