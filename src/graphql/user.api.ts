import { gql } from '@apollo/client';

//----------------------------Delete Account------------------------
gql`
    mutation deleteAccount($input: DeleteAccountInput!) {
        deleteMyAccount(deleteAccountInput: $input) {
            user_id
        }
    }
`;
//----------------------------Delete Account------------------------
gql`
    query getUsers(
        $paginationInput: PaginationInput
        $userFindOptionsInput: UserFindOptionsInput
    ) {
        users(
            paginationInput: $paginationInput
            userFindOptionsInput: $userFindOptionsInput
        ) {
            data {
                last_name
                user_id
                created_at
                first_name
                current_stadium_role {
                    stadium_role_id
                }
                phoneNumber {
                    phone_number_value
                }
                email {
                    is_validated
                    email_value
                }
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;
//----------------------------Get My Profile------------------------
gql`
    query getMyProfile($turfFindOptionsInput: TurfFindOptionsInput) {
        getMyProfile {
            user_id
            email {
                # createdAt
                email_id
                email_value
                # updatedAt
                is_validated
            }
            user_name
            first_name
            last_name
            force_reset_password
            two_factor_auth
            is_new
            is_admin
            stadiums(
                stadiumFindOptionsInput: {
                    filterOption: { field: status, values: "ACTIVE" }
                }
            ) {
                data {
                    stadium_id
                    status
                }
            }
            currentStadium {
                name
                stadium_id
                user_id
                turfs(turfFindOptionsInput: $turfFindOptionsInput) {
                    data {
                        name
                        turf_id
                        price
                    }
                }
                cover {
                    url
                }
                session_duration_in_seconds
                has_academy_feature
                has_employment_feature
            }
            current_stadium_permissions {
                data {
                    stadium_permission_code
                }
            }
            profile_image {
                url
            }
        }
    }
`;
//----------------------------Update My password------------------------
gql`
    mutation updatePassword($input: UpdatePasswordInput!) {
        updatePassword(updatePasswordInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Update My profile------------------------
gql`
    mutation updateProfile($input: UpdateProfileInput!) {
        updateProfile(updateProfileInput: $input) {
            user_id
        }
    }
`;

//----------------------------Delete user------------------------

gql`
    mutation deleteUser($input: UniqueInput!) {
        deleteUser(uniqueInput: $input) {
            user_id
        }
    }
`;
