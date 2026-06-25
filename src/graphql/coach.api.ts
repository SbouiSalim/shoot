import { gql } from '@apollo/client';

gql`
    query coaches(
        $paginationInput: PaginationInput
        $stadiumEmploymentFindOptionsInput: StadiumEmploymentFindOptionsInput
    ) {
        coaches(
            paginationInput: $paginationInput
            stadiumEmploymentFindOptionsInput: $stadiumEmploymentFindOptionsInput
        ) {
            data {
                created_at
                employee {
                    first_name
                    last_name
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
    mutation CreateCoach(
        $createStadiumEmploymentInput: CreateStadiumEmploymentInput!
    ) {
        createCoach(
            createStadiumEmploymentInput: $createStadiumEmploymentInput
        ) {
            created_at
        }
    }
`;
gql`
    mutation updateCoach(
        $updateStadiumEmploymentInput: UpdateStadiumEmploymentInput!
    ) {
        updateCoach(
            updateStadiumEmploymentInput: $updateStadiumEmploymentInput
        ) {
            created_at
        }
    }
`;
