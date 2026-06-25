import { AcademyInvoiceTypeEnum, PaymentStatusEnum } from '@/graphql/types';

export type FormInvoiceType = {
    amount_to_pay: number;
    is_delivered: boolean;
    month: number;
    payment_status: PaymentStatusEnum;
    to_pay_before: Date;
    type: AcademyInvoiceTypeEnum;
    year: number;
};
