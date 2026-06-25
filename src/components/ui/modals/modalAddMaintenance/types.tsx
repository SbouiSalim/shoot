export type ModalConfirmationState = { open: boolean };
export type ModalConfirmationProps = {
    message?: string;
    textButton?: string;
    open: boolean;
    onClick?: (data: FormPropsMaintenance) => void;
    handleClose?: () => void;
    loading?: boolean;
    refetch: () => void;
};
export type FormPropsMaintenance = {
    turf: string;
    start_date_time: string;
    end_date_time: string;
    name: string;
    description: string;
};
