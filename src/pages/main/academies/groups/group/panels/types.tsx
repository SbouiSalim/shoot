/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    StadiumEventApprovalStatusEnum,
    StadiumEventStatusEnum,
} from '@/graphql/types';

export type EventItemProps = {
    __typename?: 'StadiumEvent';
    order_in_group?: string | null;
    status: StadiumEventStatusEnum;
    approval_status: StadiumEventApprovalStatusEnum;
    stadium_event_id: string;
    start_date_time: Date;
    end_date_time: Date;
    coach?: {
        __typename?: 'StadiumEmployment';
        optional_name?: string | null;
        employee?: {
            __typename?: 'User';
            first_name: string;
            last_name: string;
        } | null;
    } | null;
    turf?: { __typename?: 'Turf'; name: string } | null;
};

export type EventsProps = {
    loading: boolean;
    data: EventItemProps[];
    count: number;
    refetch: () => void;
};
export type ParticipantsProps = {
    loading: boolean;
    refetch: () => void;
    data: any[];
    count: number;
};

export type FormAddEventProps = {
    title?: string;
    message?: string;
    textButton?: string;
    open: boolean;
    loading?: boolean;
    onClicK?: () => void;
    refetch: () => void;
    handleClose?: () => void;
    academyGroupId?: string;
};
export type Event = {
    coach_id: string;
    end_date_time: string | Date;
    turf_id: string;
    start_date_time: string | Date;
};
export type FormProps = {
    coach_id: string;
    recurrence: 'daily' | 'weekly' | 'monthly';
    numberOfEvents: number;
    events: Array<Event>;
    turf: string;
    start_date_time: string | Date;
    end_date_time: string | Date;
};
