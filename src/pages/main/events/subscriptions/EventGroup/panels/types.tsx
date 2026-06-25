import {
    PaymentMethodEnum,
    StadiumEventApprovalStatusEnum,
    StadiumEventStatusEnum,
    TransactionStatusEnum,
} from '@/graphql/types';

export type EventItemProps = {
    __typename?: 'StadiumEvent';
    name?: string | null;
    end_date_time: Date;
    start_date_time: Date;
    order_in_group?: string | null;
    stadium_event_id: string;
    status: StadiumEventStatusEnum;
    approval_status: StadiumEventApprovalStatusEnum;
    turf?: {
        __typename?: 'Turf';
        name: string;
    } | null;
};
export type TransactionItemProps = {
    __typename?: 'StadiumTransaction';
    amount: number;
    created_at: Date;
    payment_method: PaymentMethodEnum;
    stadium_transaction_id: string;
    status: TransactionStatusEnum;
    issued_at: Date;
};

export type EventsProps = {
    loading: boolean;
    data: EventItemProps[];
    page: number;
    onChange: (page: number) => void;
    perPage: number;
    count: number;
};
export type TransactionsProps = {
    loading: boolean;
    refetch: () => void;
    data: TransactionItemProps[];
    page: number;
    onChange: (page: number) => void;
    perPage: number;
    count: number;
    remainingAmount: number;
};
