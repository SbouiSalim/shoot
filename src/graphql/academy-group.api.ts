import { gql } from '@apollo/client';

//----------------------------Create Academy Group------------------------
gql`
    mutation createAcademyGroup(
        $createAcademyGroupInput: CreateAcademyGroupInput!
    ) {
        createAcademyGroup(createAcademyGroupInput: $createAcademyGroupInput) {
            name
        }
    }
`;
//----------------------------Get list Academy Groups------------------------
gql`
    query academyGroups(
        $academyGroupFindOptionsInput: AcademyGroupFindOptionsInput
        $paginationInput: PaginationInput
    ) {
        academyGroups(
            academyGroupFindOptionsInput: $academyGroupFindOptionsInput
            paginationInput: $paginationInput
        ) {
            data {
                academy_group_id
                created_at
                name
                description
                color
                involved_coaches {
                    pageInfo {
                        totalCount
                    }
                }
                participants {
                    pageInfo {
                        totalCount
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

//----------------------------Update Academy Group------------------------
gql`
    mutation updateAcademyGroup(
        $updateAcademyGroupInput: UpdateAcademyGroupInput!
    ) {
        updateAcademyGroup(updateAcademyGroupInput: $updateAcademyGroupInput) {
            name
        }
    }
`;

//----------------------------Delete Academy Group------------------------
gql`
    mutation deleteAcademyGroup($uniqueInput: UniqueInput!) {
        deleteAcademyGroup(uniqueInput: $uniqueInput) {
            name
        }
    }
`;

gql`
    query academyGroup(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
        $stadiumEventFindOptionsInput: StadiumEventFindOptionsInput
    ) {
        academyGroup(uniqueInput: $uniqueInput) {
            name
            description
            color
            academy_group_id
            stadium_events(
                paginationInput: $paginationInput
                stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
            ) {
                data {
                    coach {
                        employee {
                            first_name
                            last_name
                        }
                        optional_name
                    }
                    order_in_group
                    status
                    approval_status
                    stadium_event_id
                    start_date_time
                    end_date_time
                    turf {
                        name
                    }
                }
                pageInfo {
                    pageCount
                    totalCount
                }
            }
        }
    }
`;
