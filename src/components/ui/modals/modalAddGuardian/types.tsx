export type ModalConfirmationState = { open: boolean };
export type ModalConfirmationProps = {
    title?: string;
    message?: string;
    textButton?: string;
    open: boolean;
    onSubmit: (data: FormProps) => void;
    handleClose?: () => void;
    loading?: boolean;
};
export type FormProps = {
    CIN: string;
    search: string;
    FirstName: string;
    LastName: string;
    job: string;
    note: string;
    email: string;
    phone: string;
    secondPhone: string;
};
