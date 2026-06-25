import {
    PaymentMethodEnum,
    StadiumEventApprovalStatusEnum,
    TransactionStatusEnum,
} from '@/graphql/types';

export type FormProps = {
    status: StadiumEventApprovalStatusEnum;
    amount_to_pay: number;
    start_date_time: Date | string;
    end_date_time: Date | string;
};
export type itemProps = {
    amount: number;
    created_at: Date;
    payment_method: PaymentMethodEnum;
    status: TransactionStatusEnum;
    stadium_transaction_id: string;
};
