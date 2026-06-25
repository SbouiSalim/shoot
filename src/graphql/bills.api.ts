import { gql } from '@apollo/client';

gql`
    query getBill(
        $uniqueInput: UniqueInput!
        $transactionsPaginationInput: PaginationInput
    ) {
        stadiumBill(uniqueInput: $uniqueInput) {
            amount_to_pay
            created_at
            month
            paid_amount
            stadium_bill_id
            payment_status
            employee {
                optional_name
                optional_last_name
                stadium_employment_id
            }
            to_pay_before
            transactions(paginationInput: $transactionsPaginationInput) {
                data {
                    amount
                    created_at
                    payment_method
                    stadium_transaction_id
                    status
                    issued_at
                }
                pageInfo {
                    pageCount
                    totalCount
                }
            }
        }
    }
`;

gql`
    mutation addPaymentStadiumEmployment(
        $addPaymentStadiumEmploymentInput: AddPaymentInput!
    ) {
        addPaymentStadiumEmployment(
            addPaymentStadiumEmploymentInput: $addPaymentStadiumEmploymentInput
        ) {
            stadium_id
        }
    }
`;

gql`
    query getBills(
        $paginationInput: PaginationInput
        $stadiumBillFindOptionsInput: StadiumBillFindOptionsInput
    ) {
        stadiumBills(
            paginationInput: $paginationInput
            stadiumBillFindOptionsInput: $stadiumBillFindOptionsInput
        ) {
            data {
                amount_to_pay
                created_at
                month
                paid_amount
                stadium_bill_id
                payment_status
                to_pay_before
                employee {
                    optional_name
                    optional_last_name
                }
                type
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;

gql`
    query getBillsByEmployee($paginationInput: PaginationInput, $ID: String!) {
        stadiumBills(
            paginationInput: $paginationInput
            stadiumBillFindOptionsInput: {
                filterOption: { field: stadium_employment_id, values: [$ID] }
            }
        ) {
            data {
                amount_to_pay
                created_at
                month
                year
                paid_amount
                stadium_bill_id
                payment_status
                to_pay_before
                type
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
        stadiumEmployment(uniqueInput: { id: $ID }) {
            stadium_employment_id
            optional_phone_number
            optional_name
            optional_last_name
            optional_identifier
            salary
            stadium_role {
                name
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
    mutation createStadiumBill(
        $createStadiumBillInput: CreateStadiumBillInput!
    ) {
        createStadiumBill(createStadiumBillInput: $createStadiumBillInput) {
            created_at
        }
    }
`;
gql`
    mutation updateStadiumBill(
        $updateStadiumBillInput: UpdateStadiumBillInput!
    ) {
        updateStadiumBill(updateStadiumBillInput: $updateStadiumBillInput) {
            created_at
        }
    }
`;
gql`
    mutation deleteStadiumBill($uniqueInput: UniqueInput!) {
        deleteStadiumBill(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;
