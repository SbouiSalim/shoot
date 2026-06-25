import { PaymentStatusEnum } from '@/graphql/types';

export type ItemProps = {
    __typename?: 'StadiumBill';
    amount_to_pay: number;
    created_at: Date;
    month: number;
    paid_amount: number;
    stadium_bill_id: string;
    payment_status: PaymentStatusEnum;
    to_pay_before?: Date | null;
};
