import { useForm } from 'react-hook-form';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Backdrop, Fade, Modal } from '@mui/material';
import Box from '@mui/material/Box';
import DialogContent from '@mui/material/DialogContent';

import { Container, CustomDialogTitle } from './styles';

import { FormProps, ModalConfirmationProps } from './types';

import { useCreateAcademyGroupMutation } from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { Button, Column, Form, Input, Row } from '../../../Commons';

import { toast } from 'sonner';

export const ModalAddGroup = (props: ModalConfirmationProps) => {
    const { textButton, open, handleClose, refetch } = props;
    const { t } = useTranslation('Groups');
    const methods = useForm<FormProps>({
        defaultValues: {
            name: '',
        },
    });
    const [createAcademyGroup, { loading }] = useCreateAcademyGroupMutation();

    const handleCreateGroup = async (data: FormProps) => {
        await createAcademyGroup({
            variables: {
                createAcademyGroupInput: {
                    name: data.name,
                },
            },
            onCompleted: () => {
                methods.reset();
                toast.success(t('SuccessMessage'));
                handleClose?.();
                refetch();
            },
            onError: (error) => {
                handleClose?.();
                methods.reset();
                getErrorMessage(error);
            },
        });
    };
    return (
        <Form methods={methods}>
            <Modal
                open={open}
                onClose={() => {
                    handleClose?.();
                    methods.reset();
                }}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                aria-labelledby="keep-mounted-modal-title"
                aria-describedby="keep-mounted-modal-description"
            >
                <Fade in={open}>
                    <Container>
                        <Button
                            variant="pill"
                            onClick={handleClose}
                            startIcon={<ArrowBackRoundedIcon />}
                        >
                            {t('Back')}
                        </Button>
                        <CustomDialogTitle>{t('AddGroup')}</CustomDialogTitle>
                        <DialogContent>
                            <Column gap={1}>
                                <Row>
                                    <Input
                                        name="name"
                                        type="text"
                                        variant="outlined"
                                        placeholder={t('name')}
                                        autoFocus
                                        size="small"
                                        minLength={1}
                                        required
                                    />
                                </Row>
                            </Column>
                        </DialogContent>
                        <Box display="flex" justifyContent="center" padding={2}>
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={methods.handleSubmit(
                                    handleCreateGroup,
                                )}
                                type="submit"
                                loading={loading}
                            >
                                {textButton}
                            </Button>
                        </Box>
                    </Container>
                </Fade>
            </Modal>
        </Form>
    );
};
