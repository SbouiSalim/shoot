import { PaymentMethodEnum, TransactionStatusEnum } from '@/graphql/types';

export type FormProps = {
    amount_to_pay: number;
    issued_at: Date | undefined;
};
export type itemProps = {
    amount: number;
    created_at: Date;
    payment_method: PaymentMethodEnum;
    status: TransactionStatusEnum;
    stadium_transaction_id: string;
};
