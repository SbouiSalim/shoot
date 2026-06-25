import { Box, BoxProps } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogContentText, {
    DialogContentTextProps,
} from '@mui/material/DialogContentText';
import DialogTitle, { DialogTitleProps } from '@mui/material/DialogTitle';
import { styled } from '@mui/material/styles';

export const CustomDialog = styled(Dialog)({
    '& .MuiDialog-paper': {
        minWidth: 632,
        borderRadius: '25px',
        padding: '16px',
    },
});

export const CustomDialogTitle = styled(DialogTitle)<DialogTitleProps>(
    ({ theme }) => ({
        textAlign: 'start',
        fontWeight: 500,
        fontSize: 24,
        color: theme.palette.text.primary,
    }),
);

export const CustomDialogContentText = styled(
    DialogContentText,
)<DialogContentTextProps>(({ theme }) => ({
    color: theme.palette.text.primary,
    textAlign: 'center',
    fontWeight: 600,
    fontSize: 14,
}));

export const Container = styled(Box)<BoxProps>(({ theme }) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: theme.palette.background.paper,
    borderRadius: 8,
    width: 500,
    padding: 4,
    boxShadow: '24px',
    color: '#fff',
    maxHeight: '90%',
    overflowY: 'auto',
}));
