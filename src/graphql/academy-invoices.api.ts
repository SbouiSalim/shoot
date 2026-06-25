import { gql } from '@apollo/client';

gql`
    query academyInvoices(
        $paginationInput: PaginationInput
        $academyInvoiceFindOptionsInput: AcademyInvoiceFindOptionsInput
    ) {
        academyInvoices(
            paginationInput: $paginationInput
            academyInvoiceFindOptionsInput: $academyInvoiceFindOptionsInput
        ) {
            data {
                academy_invoice_id
                amount_to_pay
                type
                month
                year
                payment_status
                created_at
                academy_participant {
                    name
                    last_name
                    academy_guardian {
                        first_name
                        last_name
                        phone
                    }
                }
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;

gql`
    query academyInvoice(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
        $stadiumTransactionFindOptionsInput: StadiumTransactionFindOptionsInput
    ) {
        academyInvoice(uniqueInput: $uniqueInput) {
            academy_invoice_id
            amount_to_pay
            paid_amount
            type
            year
            month
            transactions(
                paginationInput: $paginationInput
                StadiumTransactionFindOptionsInput: $stadiumTransactionFindOptionsInput
            ) {
                data {
                    stadium_transaction_id
                    status
                    amount
                    created_at
                    payment_method
                    issued_at
                }
                pageInfo {
                    pageCount
                    totalCount
                }
            }
            academy_participant {
                name
                last_name
                academy_participant_id
                academy_group {
                    color
                    academy_group_id
                }
            }
            academy_guardian {
                email
                first_name
                last_name
                academy_guardian_id
            }
        }
    }
`;

gql`
    query getParticipantsWithInvoices(
        $paginationInput: PaginationInput
        $academyInvoiceFindOptionsInput: AcademyInvoiceFindOptionsInput
        $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput
    ) {
        academyParticipants(
            paginationInput: $paginationInput
            academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
        ) {
            pageInfo {
                pageCount
                totalCount
            }
            data {
                id: academy_participant_id
                last_name
                name
                invoices(
                    academyInvoiceFindOptionsInput: $academyInvoiceFindOptionsInput
                ) {
                    data {
                        month
                        payment_status
                        paid_amount
                        amount_to_pay
                        type
                    }
                }
                academy_guardian {
                    last_name
                    first_name
                    phone
                    second_phone
                }
            }
        }
    }
`;

gql`
    mutation addPaymentAcademyInvoice($addPaymentInput: AddPaymentInput!) {
        addPaymentAcademyInvoice(addPaymentInput: $addPaymentInput) {
            academy_invoice_id
        }
    }
`;
gql`
    mutation deleteStadiumTransaction($uniqueInput: UniqueInput!) {
        deleteStadiumTransaction(uniqueInput: $uniqueInput) {
            academy_invoice_id
        }
    }
`;

gql`
    mutation createAcademyInvoice(
        $createAcademyInvoiceInput: CreateAcademyInvoiceInput!
    ) {
        createAcademyInvoice(
            createAcademyInvoiceInput: $createAcademyInvoiceInput
        ) {
            created_at
        }
    }
`;

gql`
    mutation deleteAcademyInvoice($uniqueInput: UniqueInput!) {
        deleteAcademyInvoice(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;

gql`
    mutation updateAcademyInvoice(
        $updateAcademyInvoiceInput: UpdateAcademyInvoiceInput!
    ) {
        updateAcademyInvoice(
            updateAcademyInvoiceInput: $updateAcademyInvoiceInput
        ) {
            created_at
        }
    }
`;
