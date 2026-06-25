import { useEffect } from 'react';

import { useForm } from 'react-hook-form';

import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { Dialog, DialogContent, IconButton, Typography } from '@mui/material';

import { OutfitItemProps, SellOutfitFormProps } from './types';

import { Button, Form, Input, Row, Select } from '@/components';
import {
    useAcademyParticipantsQuery,
    useSellOutfitToParticipantMutation,
} from '@/graphql/types';
import { formatNames, getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { toast } from 'sonner';

interface SellOutfitModalProps {
    open: boolean;
    outfit: OutfitItemProps;
    handleClose: () => void;
    refetch: () => void;
}

export const SellOutfitModal = ({
    open,
    outfit,
    handleClose,
    refetch,
}: SellOutfitModalProps) => {
    const { t } = useTranslation('Outfits');

    const methods = useForm<SellOutfitFormProps>({
        defaultValues: {
            academy_participant_id: '',
            size: '',
            amount_to_pay: outfit?.price?.toString() || '',
            payment_status: 'PENDING',
            to_pay_before: new Date().toISOString().split('T')[0],
        },
    });

    const { data: participantsData, loading: loadingParticipants } =
        useAcademyParticipantsQuery({
            variables: {
                paginationInput: {
                    limit: 1000,
                    page: 1,
                },
            },
        });

    const [sellOutfitToParticipant, { loading }] =
        useSellOutfitToParticipantMutation({
            onError: (error) => getErrorMessage(error),
        });

    useEffect(() => {
        if (outfit?.price) {
            methods.setValue('amount_to_pay', outfit.price.toString());
        }
    }, [outfit, methods]);

    const onSubmit = async (data: SellOutfitFormProps) => {
        if (!outfit?.academy_outfit_id) return;

        // Find the variant ID from the selected size
        const selectedVariant = outfit.sizes?.data?.find(
            (s) => String(s.size) === String(data.size),
        );

        if (!selectedVariant) {
            toast.error(t('SizeNotFound') || 'Size not found');
            return;
        }

        if (!selectedVariant.academy_outfit_variant_id) {
            toast.error(t('VariantIdNotFound') || 'Variant ID not found');
            return;
        }

        try {
            await sellOutfitToParticipant({
                variables: {
                    sellOutfitToParticipantInput: {
                        academy_outfit_variant_id:
                            selectedVariant.academy_outfit_variant_id,
                        academy_participant_id: data.academy_participant_id,
                        payment_status: data.payment_status,
                        to_pay_before: data.to_pay_before
                            ? new Date(data.to_pay_before)
                            : undefined,
                        is_delivered: true,
                    },
                },
                onCompleted: () => {
                    toast.success(t('OutfitSoldSuccessfully'));
                    methods.reset();
                    handleClose();
                    refetch();
                },
                onError: (error) => getErrorMessage(error),
            });

            toast.success(t('OutfitSoldSuccessfully'));
            methods.reset();
            handleClose();
            refetch();
        } catch (error) {
            // Error handling is done in mutation hook
        }
    };

    const availableSizes =
        outfit?.sizes?.data?.map((size) => ({
            label: `${size.size} (${t('Available')}: ${size.available_quantity})`,
            value: size.size,
        })) || [];

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogContent>
                <Form methods={methods} onSubmit={onSubmit} Column gap={3}>
                    <Row
                        alignContent="center"
                        justifyContent="space-between"
                        mb={2}
                    >
                        <Typography variant="h5" component="h2">
                            {t('SellOutfit')}: {outfit?.name}
                        </Typography>
                        <IconButton onClick={handleClose}>
                            <CloseRoundedIcon />
                        </IconButton>
                    </Row>

                    <Select
                        name="academy_participant_id"
                        label={t('SelectParticipant')}
                        data={
                            participantsData?.academyParticipants?.data?.map(
                                (participant) => ({
                                    label: formatNames(
                                        participant.name || '',
                                        participant.last_name || '',
                                    ),
                                    value: participant.academy_participant_id,
                                }),
                            ) || []
                        }
                        getOptionLabel={(item) => item?.label}
                        getOptionValue={(item) => item?.value}
                        required
                    />

                    <Select
                        name="size"
                        label={t('SelectSize')}
                        data={availableSizes}
                        getOptionLabel={(item) => item?.label}
                        getOptionValue={(item) => item?.value}
                        required
                    />

                    <Input
                        name="amount_to_pay"
                        label={t('AmountToPay')}
                        type="number"
                        required
                        inputProps={{ min: 0, step: 0.01 }}
                    />

                    <Select
                        name="payment_status"
                        label={t('PaymentStatus')}
                        data={[
                            {
                                value: 'PENDING',
                                label: t('PENDING'),
                            },
                            {
                                value: 'PAID',
                                label: t('PAID'),
                            },
                            {
                                value: 'IGNORED',
                                label: t('IGNORED'),
                            },
                        ]}
                        getOptionLabel={(item) => item?.label}
                        getOptionValue={(item) => item?.value}
                        required
                    />

                    <Input
                        name="to_pay_before"
                        label={t('ToPayBefore')}
                        type="date"
                        required
                    />

                    <Row gap={2} width="100%">
                        <Button
                            type="submit"
                            loading={loading || loadingParticipants}
                            fullWidth
                            variant="contained"
                        >
                            {t('Confirm')}
                        </Button>
                        <Button
                            type="button"
                            fullWidth
                            onClick={handleClose}
                            variant="outlined"
                        >
                            {t('Cancel')}
                        </Button>
                    </Row>
                </Form>
            </DialogContent>
        </Dialog>
    );
};
