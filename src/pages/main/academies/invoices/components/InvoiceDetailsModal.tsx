import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import CloseIcon from '@mui/icons-material/Close';
import {
    Box,
    CircularProgress,
    Dialog,
    IconButton,
    Typography,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';

import { Column, Row } from '@/components';
import {
    AcademyParticipantQuery,
    useAcademyParticipantQuery,
} from '@/graphql/types';
import { getTextStatusColor } from '@/helpers';
import { useTheme, useTranslation } from '@/hooks';

interface InvoiceDetailsModalProps {
    open: boolean;
    onClose: () => void;
    participantId: string;
}

type ParticipantInvoiceType = NonNullable<
    AcademyParticipantQuery['academyParticipant']
>['invoices']['data'][number];

const InvoiceDetailsModal = ({
    open,
    onClose,
    participantId,
}: InvoiceDetailsModalProps) => {
    const { t } = useTranslation('Invoices');
    const { dir } = useTheme();
    const [year, setYear] = useState<number | null>(new Date()?.getFullYear());
    const navigate = useNavigate();
    const { data, loading } = useAcademyParticipantQuery({
        variables: {
            uniqueInput: {
                id: participantId,
            },
            academyInvoiceFindOptionsInput: year
                ? {
                      filterOptions: [
                          {
                              field: 'type',
                              values: [
                                  'ACADEMY_SUBSCRIPTION_INVOICE',
                                  'ACADEMY_INSURANCE_INVOICE',
                                  'ACADEMY_REGISTRATION_FEE_INVOICE',
                              ],
                          },
                          {
                              field: 'year',
                              values: [year.toString()],
                          },
                      ],
                  }
                : {
                      filterOption: {
                          field: 'type',
                          values: [
                              'ACADEMY_SUBSCRIPTION_INVOICE',
                              'ACADEMY_INSURANCE_INVOICE',
                              'ACADEMY_REGISTRATION_FEE_INVOICE',
                          ],
                      },
                  },
        },
        skip: !open || !participantId,
    });
    const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

    // Find insurance and registration fee invoices
    const insuranceInvoice = data?.academyParticipant?.invoices?.data.find(
        (x) => x.type === 'ACADEMY_INSURANCE_INVOICE',
    );
    console.log(insuranceInvoice);
    console.log(year);
    console.log(data?.academyParticipant?.invoices?.data);
    const registrationFeeInvoice =
        data?.academyParticipant?.invoices?.data.find(
            (x) => x.type === 'ACADEMY_REGISTRATION_FEE_INVOICE',
        );
    console.log(registrationFeeInvoice);
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    position: 'absolute',
                    ...(dir === 'rtl' ? { left: 0 } : { right: 0 }),
                    borderRadius: '8px',
                },
            }}
        >
            <Column gap={2} p={3}>
                <Row justifyContent="space-between" alignItems="center">
                    <Typography variant="h6">
                        {t('InvoicesListDetails')}
                    </Typography>
                    <IconButton onClick={onClose}>
                        <CloseIcon />
                    </IconButton>
                </Row>
                <Column gap={1}>
                    <Typography variant="subtitle2" fontWeight={600}>
                        {t('SelectAYear')}
                    </Typography>
                    <DatePicker
                        label={t('SelectAYear')}
                        views={['year']}
                        onChange={(data) =>
                            data && setYear(data?.getFullYear())
                        }
                        sx={{ width: '100%' }}
                        value={year ? new Date(year, 0, 1) : null}
                        slotProps={{
                            textField: { size: 'small' },
                        }}
                    />
                </Column>

                {/* Insurance and Registration Fee Status */}
                <Column gap={1}>
                    <Typography variant="subtitle2" fontWeight={600}>
                        {t('AdditionalFees')}
                    </Typography>
                    {loading ? (
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: '60px',
                            }}
                        >
                            <CircularProgress size={24} />
                        </Box>
                    ) : (
                        <>
                            <Box
                                sx={{
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 2,
                                    p: 2,
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    opacity: !insuranceInvoice ? 0.5 : 1,
                                    pointerEvents: !insuranceInvoice
                                        ? 'none'
                                        : 'auto',
                                }}
                                onClick={() => {
                                    insuranceInvoice &&
                                        navigate(
                                            `/academies/invoices/${insuranceInvoice?.academy_invoice_id}`,
                                        );
                                }}
                            >
                                <Typography variant="body2" fontWeight={600}>
                                    {t('Insurance')}
                                </Typography>
                                <Typography variant="body2">
                                    {insuranceInvoice ? (
                                        <>
                                            <span
                                                style={{
                                                    color: getTextStatusColor(
                                                        insuranceInvoice.payment_status,
                                                    ),
                                                }}
                                            >
                                                {t(
                                                    insuranceInvoice.payment_status,
                                                )}
                                            </span>{' '}
                                            - {insuranceInvoice.paid_amount} /{' '}
                                            {insuranceInvoice.amount_to_pay}
                                        </>
                                    ) : (
                                        '-'
                                    )}
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 2,
                                    p: 2,
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    opacity: !registrationFeeInvoice ? 0.5 : 1,
                                    pointerEvents: !registrationFeeInvoice
                                        ? 'none'
                                        : 'auto',
                                }}
                                onClick={() => {
                                    registrationFeeInvoice &&
                                        navigate(
                                            `/academies/invoices/${registrationFeeInvoice?.academy_invoice_id}`,
                                        );
                                }}
                            >
                                <Typography variant="body2" fontWeight={600}>
                                    {t('RegistrationFee')}
                                </Typography>
                                <Typography variant="body2">
                                    {registrationFeeInvoice ? (
                                        <>
                                            <span
                                                style={{
                                                    color: getTextStatusColor(
                                                        registrationFeeInvoice.payment_status,
                                                    ),
                                                }}
                                            >
                                                {t(
                                                    registrationFeeInvoice.payment_status,
                                                )}
                                            </span>{' '}
                                            -{' '}
                                            {registrationFeeInvoice.paid_amount}{' '}
                                            /{' '}
                                            {
                                                registrationFeeInvoice.amount_to_pay
                                            }
                                        </>
                                    ) : (
                                        '-'
                                    )}
                                </Typography>
                            </Box>
                        </>
                    )}
                </Column>

                <Column gap={1}>
                    <Typography variant="subtitle2" fontWeight={600}>
                        {t('InvoicesList')}
                    </Typography>
                    <Column gap={1}>
                        {loading ? (
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    height: '100px',
                                }}
                            >
                                <CircularProgress />
                            </Box>
                        ) : (
                            months.map((month) => {
                                const invoice:
                                    | ParticipantInvoiceType
                                    | undefined =
                                    data?.academyParticipant?.invoices?.data.find(
                                        (x) =>
                                            x.month === month &&
                                            x.type ===
                                                'ACADEMY_SUBSCRIPTION_INVOICE',
                                    );

                                const status = invoice?.payment_status;
                                const paid = invoice?.paid_amount ?? 0;
                                const total = invoice?.amount_to_pay ?? 0;

                                return (
                                    <Box
                                        key={month}
                                        sx={{
                                            border: '1px solid',
                                            borderColor: 'divider',
                                            borderRadius: 2,
                                            p: 2,
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            cursor: 'pointer',
                                            opacity: !invoice ? 0.5 : 1,
                                            pointerEvents: !invoice
                                                ? 'none'
                                                : 'auto',
                                        }}
                                        onClick={() => {
                                            invoice?.academy_invoice_id &&
                                                navigate(
                                                    `/academies/invoices/${invoice?.academy_invoice_id}`,
                                                );
                                        }}
                                    >
                                        <Typography
                                            variant="body2"
                                            fontWeight={600}
                                        >
                                            {t(month.toString())}
                                        </Typography>
                                        <Typography variant="body2">
                                            {status ? (
                                                <>
                                                    <span
                                                        style={{
                                                            color: getTextStatusColor(
                                                                status,
                                                            ),
                                                        }}
                                                    >
                                                        {t(status)}
                                                    </span>{' '}
                                                    - {paid} / {total}
                                                </>
                                            ) : (
                                                '-'
                                            )}
                                        </Typography>
                                    </Box>
                                );
                            })
                        )}
                    </Column>
                </Column>
            </Column>
        </Dialog>
    );
};

export default InvoiceDetailsModal;
