import { Dispatch, SetStateAction } from 'react';

export type ModalConfirmationState = { open: boolean };
export type ModalConfirmationProps = {
    title?: string;
    message?: string;
    textButton?: string;
    open: boolean;
    onSubmit?: (data: FormProps) => void;
    handleClose?: () => void;
    loading?: boolean;
    refetch: () => void;
    clickedDate?: Date | '';
    endDate: string | '';
    setEndDate: Dispatch<SetStateAction<string>>;
    startDate: string | '';
    setStartDate: Dispatch<SetStateAction<string>>;
};
export type FormProps = {
    turf: string;
    start_date_time: string | Date;
    end_date_time: string | Date;
    name: string | undefined;
    amount_to_pay: number | '';
    discount: number | '';
    paid_amount: number | '';
    amountWithoutDiscount: number | '';
    firstName: string;
    lastName: string;
    phoneNumber: string;
};
