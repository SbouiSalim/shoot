export type ModalConfirmationState = { open: boolean };
export type ModalConfirmationProps = {
    title?: string;
    message?: string;
    textButton?: string;
    open: boolean;
    loading?: boolean;
    onClicK?: () => void;
    refetch: () => void;
    handleClose?: () => void;
};
export type Event = {
    end_date_time: string | Date;
    turf_id: string;
    start_date_time: string | Date;
};
export type FormProps = {
    recurrence: 'daily' | 'weekly' | 'monthly';
    numberOfEvents: number;
    events: Array<Event>;
    turf: string;
    start_date_time: string | Date;
    end_date_time: string | Date;
    name: string;
    phoneNumber: string;
    title: string;
    amount_to_pay: string;
    discount: string;
    paid_amount: string;
    amountWithoutDiscount: number;
    customPrice: number;
};
