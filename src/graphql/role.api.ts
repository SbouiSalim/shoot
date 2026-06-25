import { gql } from '@apollo/client';

gql`
    query stadiumPermissions {
        stadiumPermissions {
            data {
                stadium_permission_id
                stadium_permission_code
                name
                description
            }
        }
    }
`;

gql`
    mutation createStadiumRole(
        $createStadiumRoleInput: CreateStadiumRoleInput!
    ) {
        createStadiumRole(createStadiumRoleInput: $createStadiumRoleInput) {
            name
        }
    }
`;

gql`
    mutation updateStadiumRole(
        $updateStadiumRoleInput: UpdateStadiumRoleInput!
    ) {
        updateStadiumRole(updateStadiumRoleInput: $updateStadiumRoleInput) {
            name
        }
    }
`;

gql`
    query stadiumRoles(
        $paginationInput: PaginationInput
        $stadiumRoleFindOptionsInput: StadiumRoleFindOptionsInput
    ) {
        stadiumRoles(
            paginationInput: $paginationInput
            stadiumRoleFindOptionsInput: $stadiumRoleFindOptionsInput
        ) {
            data {
                created_at
                description
                is_coach
                name
                stadium_role_id
                stadium_id
                permissions {
                    data {
                        stadium_permission_code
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
    mutation deleteStadiumRole($uniqueInput: UniqueInput!) {
        deleteStadiumRole(uniqueInput: $uniqueInput) {
            name
        }
    }
`;

gql`
    query stadiumRole($uniqueInput: UniqueInput!) {
        stadiumRole(uniqueInput: $uniqueInput) {
            created_at
            description
            is_coach
            name
            permissions {
                data {
                    name
                    stadium_permission_id
                    stadium_permission_code
                }
            }
        }
    }
`;
