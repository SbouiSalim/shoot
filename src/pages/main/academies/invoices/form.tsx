import { SubmitHandler, useFormContext, useWatch } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import { Typography } from '@mui/material';

import { FormInvoiceType } from './types';

import { Button, Form, Input, Row, Select } from '@/components';
import { CheckboxElement } from '@/components/Commons/CheckBoxElemet/checkBoxElement';
import {
    AcademyParticipantQuery,
    useCreateAcademyInvoiceMutation,
    useUpdateAcademyInvoiceMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { toast } from 'sonner';

export const FormInvoice = ({
    invoice,
    handleClose,
    refetch,
    Visibility,
}: {
    invoice:
        | NonNullable<
              AcademyParticipantQuery['academyParticipant']
          >['invoices']['data'][0]
        | null;
    Visibility: 'create' | 'edit' | false;
    handleClose: () => void;
    refetch: () => void;
}) => {
    const { t } = useTranslation('Invoices');
    const { id } = useParams();
    const methods = useFormContext<FormInvoiceType>();
    const selectedType = useWatch({ name: 'type', control: methods.control });

    const [createInvoice, { loading: loadingCreate }] =
        useCreateAcademyInvoiceMutation();
    const [updateInvoice, { loading: loadingUpdate }] =
        useUpdateAcademyInvoiceMutation();
    const handleSubmit: SubmitHandler<FormInvoiceType> = (data) => {
        if (invoice?.academy_invoice_id) {
            updateInvoice({
                variables: {
                    updateAcademyInvoiceInput: {
                        amount_to_pay: +data.amount_to_pay,
                        is_delivered: data.is_delivered,
                        month: +data.month,
                        payment_status: data.payment_status,
                        to_pay_before: data.to_pay_before,
                        year: +data.year,
                        academy_invoice_id: invoice.academy_invoice_id,
                    },
                },
                onCompleted: () => {
                    toast.success(t('SuccessMessage'));
                    methods.reset();
                    handleClose?.();
                    refetch();
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        } else {
            createInvoice({
                variables: {
                    createAcademyInvoiceInput: {
                        academy_participant_id: id ?? '',
                        amount_to_pay: +data.amount_to_pay,
                        is_delivered: data.is_delivered,
                        month: +data.month,
                        payment_status: data.payment_status,
                        to_pay_before: data.to_pay_before,
                        year: +data.year,
                        type: data.type,
                    },
                },
                onCompleted: () => {
                    toast.success(t('SuccessMessage'));
                    methods.reset();
                    handleClose?.();
                    refetch();
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        }
    };
    return (
        <Form
            methods={methods}
            onSubmit={handleSubmit}
            Paper
            Column
            sx={{ gap: 2 }}
        >
            <Input
                name="amount_to_pay"
                label={t('AmountToPay')}
                type="number"
                required
            />
            <Input name="month" label="Month" type="number" required />
            <Select
                name="payment_status"
                label={t('PaymentStatus')}
                data={[
                    {
                        value: 'IGNORED',
                        label: t('IGNORED'),
                    },
                    {
                        value: 'PAID',
                        label: t('PAID'),
                    },
                    {
                        value: 'PENDING',
                        label: t('PENDING'),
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
            <Select
                name="type"
                label={t('Type')}
                data={[
                    {
                        value: 'ACADEMY_INSURANCE_INVOICE',
                        label: t('ACADEMY_INSURANCE_INVOICE'),
                    },
                    {
                        value: 'ACADEMY_OUTFIT_INVOICE',
                        label: t('ACADEMY_OUTFIT_INVOICE'),
                    },
                    {
                        value: 'ACADEMY_REGISTRATION_FEE_INVOICE',
                        label: t('ACADEMY_REGISTRATION_FEE_INVOICE'),
                    },
                    {
                        value: 'ACADEMY_SUBSCRIPTION_INVOICE',
                        label: t('ACADEMY_SUBSCRIPTION_INVOICE'),
                    },
                ]}
                getOptionLabel={(item) => item?.label}
                getOptionValue={(item) => item?.value}
                required
                disabled={!!invoice}
            />

            {selectedType === 'ACADEMY_OUTFIT_INVOICE' && (
                <Row gap={2} alignItems="center">
                    <Typography>Outfit delivered:</Typography>
                    <CheckboxElement name="is_delivered" />
                </Row>
            )}

            <Input name="year" label="Year" type="number" required />
            <Row alignContent="center" justifyContent="center" gap={2}>
                <Button variant="outlined" type="reset" onClick={handleClose}>
                    {t('Cancel')}
                </Button>
                <Button
                    variant="contained"
                    loading={loadingCreate || loadingUpdate}
                    type="submit"
                    onClick={methods.handleSubmit(handleSubmit)}
                >
                    {Visibility === 'create'
                        ? t('CreateInvoice')
                        : t('UpdateInvoice')}
                </Button>
            </Row>
        </Form>
    );
};
