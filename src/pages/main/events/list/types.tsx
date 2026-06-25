import {
    StadiumEventApprovalStatusEnum,
    StadiumEventTypeEnum,
} from '@/graphql/types';

export type itemProps = {
    updated_at: Date;
    amount_to_pay: number;
    approval_status: StadiumEventApprovalStatusEnum;
    client_optional_name?: string | null;
    client_optional_phone?: string | null;
    created_at: Date;
    end_date_time: Date;
    start_date_time: Date;
    stadium_event_id: string;
    name?: string | null;
    stadium_event_type: StadiumEventTypeEnum;
    paid_amount: number;
    created_for: {
        first_name: string;
        last_name: string;
    };
    stadium_event_group: {
        client_optional_name: string;
        client_optional_phone: string;
    };
};
export enum StadiumEventType {
    MATCH_RESERVATION = 'MATCH_RESERVATION',
    MAINTENANCE = 'MAINTENANCE',
    ACADEMY_SESSION = 'ACADEMY_SESSION',
    OTHER = 'OTHER',
    SUBSCRIPTION_EVENT = 'SUBSCRIPTION_EVENT',
}
