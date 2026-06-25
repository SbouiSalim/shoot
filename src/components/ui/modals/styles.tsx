import { Box, BoxProps } from '@mui/material';
import Dialog, { DialogProps } from '@mui/material/Dialog';
import DialogContentText, {
    DialogContentTextProps,
} from '@mui/material/DialogContentText';
import DialogTitle, { DialogTitleProps } from '@mui/material/DialogTitle';
import { styled } from '@mui/material/styles';

export const CustomDialog = styled(Dialog)<DialogProps>({
    '& .MuiDialog-paper': {
        minWidth: 400,
        padding: '16px',
    },
});

export const Container = styled(Box)<BoxProps>(({ theme }) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: theme.palette.background.paper,
    borderRadius: 8,
    width: 400,
    boxShadow: theme.shadows[24],
    textAlign: 'center',
}));

export const CustomDialogTitle = styled(DialogTitle)<DialogTitleProps>(
    ({ theme }) => ({
        color: theme.palette.primary.main,
        textAlign: 'center',
        fontWeight: 400,
        fontSize: 24,
    }),
);

export const CustomDialogContentText = styled(
    DialogContentText,
)<DialogContentTextProps>(({ theme }) => ({
    color: theme.palette.text.primary,
    textAlign: 'center',
    fontWeight: 600,
    fontSize: 14,
    // margin: theme.spacing(2, 0),
}));
