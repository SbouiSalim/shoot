import {
    StadiumEventApprovalStatusEnum,
    StadiumEventStatusEnum,
    StadiumEventTypeEnum,
} from '@/graphql/types';

export type itemProps = {
    stadium_event_id: string;
    stadium_event_type: StadiumEventTypeEnum;
    name?: string | null;
    status: StadiumEventStatusEnum;
    approval_status: StadiumEventApprovalStatusEnum;
    start_date_time: Date;
    end_date_time: Date;
    created_for?: {
        __typename?: 'User';
        first_name: string;
        last_name: string;
        email: { __typename?: 'Email'; email_value: string };
        profile_image?: { __typename?: 'File'; url: string } | null;
    };
};
