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
};
export type FormProps = {
    name: string;
};
