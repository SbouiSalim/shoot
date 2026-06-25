import { GetParticipantsWithInvoicesQuery } from '@/graphql/types';
import { formatNames } from '@/helpers';

export const FormatCSV = (
    data: GetParticipantsWithInvoicesQuery['academyParticipants']['data'],
    t: any,
) => {
    const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

    return data.map((participant) => {
        const row: Record<string, string> = {
            [t('LastName')]: participant.last_name || '-',
            [t('Name')]: participant.name || '-',
            [t('Parent')]: formatNames(
                participant.academy_guardian?.first_name,
                participant.academy_guardian?.last_name,
            ),
            [t('ParentPhone')]:
                [
                    participant.academy_guardian?.phone,
                    participant.academy_guardian?.second_phone,
                ]
                    .filter(Boolean)
                    .join(' / ') || '-',
        };

        // Add monthly invoice info
        months.forEach((month) => {
            const invoice = participant.invoices?.data?.find(
                (x) =>
                    x.month === month &&
                    x.type === 'ACADEMY_SUBSCRIPTION_INVOICE',
            );

            if (invoice?.payment_status) {
                const amount =
                    invoice.payment_status === 'PENDING' ||
                    invoice.payment_status === 'IGNORED'
                        ? `${invoice.paid_amount}/${invoice.amount_to_pay}`
                        : `${invoice.paid_amount}`;

                row[t(month.toString())] =
                    `${t(invoice.payment_status)} (${amount})`;
            } else {
                row[t(month.toString())] = '-';
            }
        });

        // Add insurance invoice
        const insuranceInvoice = participant.invoices?.data?.find(
            (x) => x.type === 'ACADEMY_INSURANCE_INVOICE',
        );

        if (insuranceInvoice) {
            const amount = `${insuranceInvoice.paid_amount}/${insuranceInvoice.amount_to_pay}`;
            row[t('Insurance')] =
                `${t(insuranceInvoice.payment_status)} (${amount})`;
        } else {
            row[t('Insurance')] = '-';
        }

        // Add registration fee invoice
        const registrationInvoice = participant.invoices?.data?.find(
            (x) => x.type === 'ACADEMY_REGISTRATION_FEE_INVOICE',
        );

        if (registrationInvoice) {
            const amount = `${registrationInvoice.paid_amount}/${registrationInvoice.amount_to_pay}`;
            row[t('RegistrationFee')] =
                `${t(registrationInvoice.payment_status)} (${amount})`;
        } else {
            row[t('RegistrationFee')] = '-';
        }

        return row;
    });
};
