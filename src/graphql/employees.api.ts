import { gql } from '@apollo/client';

gql`
    mutation createStadiumEmployment(
        $createStadiumEmploymentInput: CreateStadiumEmploymentInput!
    ) {
        createStadiumEmployment(
            createStadiumEmploymentInput: $createStadiumEmploymentInput
        ) {
            created_at
        }
    }
`;

gql`
    query getEmployee($uniqueInput: UniqueInput!) {
        stadiumEmployment(uniqueInput: $uniqueInput) {
            bills {
                pageInfo {
                    pageCount
                    totalCount
                }
                data {
                    month
                    paid_amount
                    payment_status
                    to_pay_before
                    stadium_bill_id
                    amount_to_pay
                }
            }
        }
    }
`;

gql`
    query stadiumEmployments(
        $paginationInput: PaginationInput
        $stadiumEmploymentFindOptionsInput: StadiumEmploymentFindOptionsInput
    ) {
        stadiumEmployments(
            paginationInput: $paginationInput
            stadiumEmploymentFindOptionsInput: $stadiumEmploymentFindOptionsInput
        ) {
            data {
                created_at
                employee {
                    email {
                        email_value
                    }
                }
                stadium_role_id
                stadium_employment_id
                optional_last_name
                optional_name
                optional_identifier
                user_id
                salary
                optional_email
                optional_phone_number
                stadium_role {
                    name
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
    mutation deleteStadiumEmployment($uniqueInput: UniqueInput!) {
        deleteStadiumEmployment(uniqueInput: $uniqueInput) {
            user_id
        }
    }
`;

gql`
    mutation updateStadiumEmployment(
        $updateStadiumEmploymentInput: UpdateStadiumEmploymentInput!
    ) {
        updateStadiumEmployment(
            updateStadiumEmploymentInput: $updateStadiumEmploymentInput
        ) {
            updated_at
        }
    }
`;
gql`
    query stadiumEmployment($uniqueInput: UniqueInput!) {
        stadiumEmployment(uniqueInput: $uniqueInput) {
            employee {
                first_name
                last_name
                is_admin
                email {
                    email_value
                }
                phoneNumber {
                    phone_number_value
                }
            }
            stadium_role {
                stadium_role_id
            }
        }
    }
`;
