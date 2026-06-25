export type ModalConfirmationProps = {
    title: string;
    message?: string;
    textButtonLeft?: string;
    textButtonRight?: string;

    open: boolean;
    leftLoading?: boolean;
    rightLoading?: boolean;
    handleClose?: () => void;
    onClickLeft?: () => void;
    onClickRight?: () => void;
    isDelete?: boolean;
};
