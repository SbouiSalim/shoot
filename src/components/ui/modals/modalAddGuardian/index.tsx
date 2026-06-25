/* eslint-disable @typescript-eslint/no-explicit-any */
import { useFormContext } from 'react-hook-form';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Backdrop, Fade, Modal } from '@mui/material';
import Box from '@mui/material/Box';
import DialogContent from '@mui/material/DialogContent';

import { Container, CustomDialogTitle } from './styles';

import { ModalConfirmationProps } from './types';

import { useTranslation } from '@/hooks';

import { Button, Column, Input, InputPhone, Row } from '../../../Commons';

export const ModalAddGuardian = (props: ModalConfirmationProps) => {
    const { textButton, open, handleClose, loading, onSubmit } = props;
    const { t } = useTranslation('Parents');
    const methods = useFormContext();

    return (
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
                    <CustomDialogTitle>{t('AddGuardian')}</CustomDialogTitle>
                    <DialogContent>
                        <Column gap={1}>
                            <Row gap={1}>
                                <Input
                                    name="CIN"
                                    type="text"
                                    variant="outlined"
                                    placeholder={t('CIN')}
                                    autoFocus
                                    size="small"
                                    minLength={1}
                                    required
                                />
                                <Input
                                    name="email"
                                    variant="outlined"
                                    placeholder={t('Email')}
                                    autoFocus
                                    size="small"
                                />
                            </Row>
                            <Row gap={1}>
                                <Input
                                    name="LastName"
                                    variant="outlined"
                                    placeholder={t('LastName')}
                                    autoFocus
                                    size="small"
                                    minLength={1}
                                    required
                                />
                                <Input
                                    name="FirstName"
                                    variant="outlined"
                                    placeholder={t('FirstName')}
                                    autoFocus
                                    size="small"
                                    minLength={1}
                                    required
                                />
                            </Row>
                            <Row gap={1}>
                                <InputPhone
                                    name="phone"
                                    variant="outlined"
                                    placeholder={t('Phone')}
                                    size="small"
                                    required
                                />
                                <InputPhone
                                    name="secondPhone"
                                    variant="outlined"
                                    placeholder={t('SecondPhone')}
                                    size="small"
                                />
                            </Row>
                            <Row>
                                <Input
                                    name="job"
                                    type="text"
                                    variant="outlined"
                                    placeholder={t('Job')}
                                    autoFocus
                                    size="small"
                                    minLength={1}
                                />
                            </Row>
                            <Row>
                                <Input
                                    name="note"
                                    type="text"
                                    multiline
                                    rows={5}
                                    variant="outlined"
                                    placeholder={t('Note')}
                                    autoFocus
                                    minLength={1}
                                />
                            </Row>
                        </Column>
                    </DialogContent>
                    <Box
                        display="flex"
                        justifyContent="center"
                        padding={2}
                        gap={2}
                    >
                        <Button
                            fullWidth
                            variant="contained"
                            onClick={methods.handleSubmit(onSubmit as any)}
                            loading={loading}
                        >
                            {textButton}
                        </Button>
                    </Box>
                </Container>
            </Fade>
        </Modal>
    );
};
