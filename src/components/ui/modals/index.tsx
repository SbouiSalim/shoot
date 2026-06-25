import {
    Backdrop,
    DialogContent,
    Fade,
    Modal,
    Typography,
} from '@mui/material';
import Box from '@mui/material/Box';

import {
    Container,
    CustomDialogContentText,
    CustomDialogTitle,
} from './styles';

import { ModalConfirmationProps } from './types';

import { Button } from '@/components';
import { Svgs } from '@/constants';
import { useTheme } from '@/hooks';

export * from './UnpaidInvoicesModal';
export * from './AbsentParticipantsModal';

export const ModalConfirmation = (props: ModalConfirmationProps) => {
    const {
        open,
        handleClose,
        title,
        message,
        textButtonLeft,
        onClickLeft,
        leftLoading,
        onClickRight,
        textButtonRight,
        isDelete,
        rightLoading,
    } = props;
    const { darkMode } = useTheme();
    return (
        <Modal
            open={open}
            onClose={handleClose}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            aria-labelledby="keep-mounted-modal-title"
            aria-describedby="keep-mounted-modal-description"
        >
            <Fade in={open}>
                <Container>
                    <CustomDialogTitle>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '60px',
                                height: '60px',
                                borderRadius: '30px',
                                backgroundColor: `${darkMode ? '#353535' : '#D1D1D1'}`, // Darker gray for the outer box in light mode
                                margin: '0 auto',
                            }}
                        >
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '20px',
                                    backgroundColor: `${darkMode ? '#3d3c3c' : '#E0E0E0'}`, // Very light gray for the inner box
                                }}
                            >
                                {isDelete ? (
                                    <Svgs.WarningIcon />
                                ) : (
                                    <Svgs.ConfirmIcon />
                                )}
                            </Box>
                        </Box>
                    </CustomDialogTitle>
                    <DialogContent>
                        <CustomDialogContentText id="keep-mounted-modal-description">
                            <Typography variant="subtitle1">{title}</Typography>
                            {message}
                        </CustomDialogContentText>
                        <Box
                            display="flex"
                            justifyContent="center"
                            padding={2}
                            gap={2}
                        >
                            {textButtonLeft && (
                                <Button
                                    fullWidth
                                    variant="contained"
                                    onClick={onClickLeft}
                                    color="primary"
                                    loading={leftLoading}
                                >
                                    {textButtonLeft}
                                </Button>
                            )}
                            {textButtonRight && (
                                <Button
                                    fullWidth
                                    variant={
                                        isDelete ? 'outlined' : 'contained'
                                    }
                                    color="error"
                                    onClick={onClickRight}
                                    sx={{
                                        fontWeight: 450,
                                    }}
                                    loading={rightLoading}
                                >
                                    {textButtonRight}
                                </Button>
                            )}
                        </Box>
                    </DialogContent>
                </Container>
            </Fade>
        </Modal>
    );
};
