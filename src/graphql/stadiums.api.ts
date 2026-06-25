import { gql } from '@apollo/client';

//----------------------------getMyStadium------------------------
gql`
    query getMyStadium(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
    ) {
        myStadium(uniqueInput: $uniqueInput) {
            stadium_id
            phone
            name
            status
            academy_insurance_price
            academy_monthly_price
            academy_registration_fee
            max_allowed_absences
            images {
                data {
                    url
                    preview: url
                    id: file_id
                    name: original_name
                }
            }
            cover {
                url
                preview: url
                id: file_id
                name: original_name
            }
            logo {
                url
                preview: url
                id: file_id
                name: original_name
            }
            description
            address {
                longitude
                latitude
                post_code
                custom_value
            }
            is_default
            turfs(paginationInput: $paginationInput) {
                pageInfo {
                    pageCount
                    totalCount
                }
                data {
                    length
                    width
                    turf_id
                    price
                    players_capacity
                    created_at
                    name
                    status
                    type
                }
            }
            opening_time
            closing_time
            email
            logo {
                url
            }
        }
    }
`;
//----------------------------getStadium------------------------
gql`
    query getStadium(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
    ) {
        stadium(uniqueInput: $uniqueInput) {
            phone
            name
            status
            images {
                data {
                    url
                    file_id
                }
            }
            cover {
                url
                file_id
            }
            logo {
                url
            }
            user {
                first_name
                last_name
                profile_image {
                    url
                }
            }
            description
            address {
                longitude
                latitude
                post_code
                custom_value
            }
            turfs(paginationInput: $paginationInput) {
                pageInfo {
                    pageCount
                    totalCount
                }
                data {
                    length
                    width
                    turf_id
                    price
                    players_capacity
                    created_at
                    name
                    status
                }
            }
            has_academy_feature
            has_employment_feature
            has_online_payment
        }
    }
`;
//----------------------------UpdateStadiumStatus------------------------
gql`
    mutation UpdateStadiumStatus($input: UpdateStadiumStatusInput!) {
        updateStadiumStatus(updateStadiumStatusInput: $input) {
            name
        }
    }
`;
//----------------------------makeDefaultStadium------------------------
gql`
    mutation makeDefaultStadium($input: UniqueInput!) {
        makeDefaultStadium(uniqueInput: $input) {
            name
        }
    }
`;
//----------------------------getStadiums------------------------
gql`
    query getStadiums(
        $paginationInput: PaginationInput
        $stadiumFindOptionsInput: StadiumFindOptionsInput
    ) {
        stadiums(
            paginationInput: $paginationInput
            stadiumFindOptionsInput: $stadiumFindOptionsInput
        ) {
            data {
                description
                email
                is_default
                name
                phone
                stadium_id
                status
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;
//----------------------------RegisterStadiums------------------------
gql`
    mutation RegisterStadium($input: RegisterStadiumInput!) {
        registerStadium(registerStadiumInput: $input) {
            stadium_id
        }
    }
`;

//----------------------------getMyStadiums------------------------
gql`
    query getMyStadiums(
        $paginationInput: PaginationInput
        $stadiumFindOptionsInput: StadiumFindOptionsInput
    ) {
        myStadiums(
            paginationInput: $paginationInput
            stadiumFindOptionsInput: $stadiumFindOptionsInput
        ) {
            data {
                description
                email
                is_default
                name
                cover {
                    url
                }
                phone
                stadium_id
                status
                opening_time
                closing_time
            }
        }
    }
`;

//----------------------------Switch Stadium------------------------
gql`
    mutation switchStadium($input: SwitchStadiumInput!) {
        switchStadium(switchStadiumInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;
//----------------------------Create Stadium------------------------
gql`
    mutation createStadium($input: CreateStadiumInput!) {
        createStadium(createStadiumInput: $input) {
            stadium_id
            name
            email
            phone
            description
            status
            user {
                user_id
                user_name
                first_name
                last_name
                force_reset_password
                two_factor_auth
            }
            is_default
        }
    }
`;
//----------------------------Update Stadium------------------------

gql`
    mutation updateStadium($input: UpdateStadiumInput!) {
        updateMyStadium(updateStadiumInput: $input) {
            updated_at
        }
    }
`;
