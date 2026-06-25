import { gql } from '@apollo/client';

gql`
    mutation updateAcademyEventAttendance(
        $updateAcademyEventAttendanceInput: UpdateAcademyEventAttendanceInput!
    ) {
        updateAcademyEventAttendance(
            updateAcademyEventAttendanceInput: $updateAcademyEventAttendanceInput
        ) {
            academy_event_attendance_id
        }
    }
`;

gql`
    query AcademyEventAttendances(
        $paginationInput: PaginationInput
        $academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput
    ) {
        academyEventAttendances(
            paginationInput: $paginationInput
            academyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
        ) {
            data {
                updated_at
                stadium_id
                stadium_event_id
                stadium_event {
                    name
                    coach {
                        optional_name
                        optional_last_name
                    }
                }
                presence_status
                note
                created_at
                academy_participant_id
                academy_participant {
                    image {
                        url
                    }
                    last_name
                    name
                    special_price
                    status
                    academy_group {
                        name
                        academy_group_id
                        color
                    }
                    academy_group_id
                }
                academy_event_attendance_id
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;

gql`
    mutation createAcademyEventAttendance(
        $createAcademyEventAttendanceInput: CreateAcademyEventAttendanceInput!
    ) {
        createAcademyEventAttendance(
            createAcademyEventAttendanceInput: $createAcademyEventAttendanceInput
        ) {
            created_at
        }
    }
`;
gql`
    mutation deleteAcademyEventAttendance($uniqueInput: UniqueInput!) {
        deleteAcademyEventAttendance(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;
