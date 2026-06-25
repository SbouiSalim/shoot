import { gql } from '@apollo/client';

//----------------------------Create Academy Participant------------------------
gql`
    mutation createAcademyParticipant(
        $createAcademyParticipantInput: CreateAcademyParticipantInput!
    ) {
        createAcademyParticipant(
            createAcademyParticipantInput: $createAcademyParticipantInput
        ) {
            name
        }
    }
`;

gql`
    query GetParticipantsAttendance(
        $academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput
        $paginationInput: PaginationInput
        $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput
    ) {
        academyParticipants(
            paginationInput: $paginationInput
            academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
        ) {
            data {
                last_name
                name
                academy_participant_id
                academy_guardian {
                    first_name
                    phone
                    identifier
                    last_name
                }
                attendance(
                    AcademyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
                ) {
                    data {
                        stadium_event_id
                        presence_status
                        note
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

//----------------------------Get list Academy Participants------------------------
gql`
    query academyParticipants(
        $paginationInput: PaginationInput
        $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput
    ) {
        academyParticipants(
            paginationInput: $paginationInput
            academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
        ) {
            data {
                name
                last_name
                special_price
                created_at
                status
                academy_guardian {
                    first_name
                    last_name
                    phone
                }
                image {
                    original_name
                    url
                }
                academy_participant_id
                academy_guardian_id
                special_price_type
                academy_group_id
                birth_date
                gender
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;

//----------------------------Delete Academy Participant------------------------
gql`
    mutation deleteAcademyParticipant($uniqueInput: UniqueInput!) {
        deleteAcademyParticipant(uniqueInput: $uniqueInput) {
            name
        }
    }
`;

//----------------------------Update Academy Participant------------------------
gql`
    mutation updateAcademyParticipant(
        $updateAcademyParticipantInput: UpdateAcademyParticipantInput!
    ) {
        updateAcademyParticipant(
            updateAcademyParticipantInput: $updateAcademyParticipantInput
        ) {
            name
        }
    }
`;

//----------------------------Get Academy Participant------------------------
gql`
    query academyParticipant(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
        $academyInvoiceFindOptionsInput: AcademyInvoiceFindOptionsInput
    ) {
        academyParticipant(uniqueInput: $uniqueInput) {
            name
            last_name
            academy_guardian {
                first_name
                last_name
                academy_guardian_id
            }
            status
            special_price
            special_price_type
            image {
                url
            }
            academy_group_id
            academy_guardian_id
            invoices(
                paginationInput: $paginationInput
                academyInvoiceFindOptionsInput: $academyInvoiceFindOptionsInput
            ) {
                data {
                    year
                    month
                    amount_to_pay
                    created_at
                    is_delivered
                    payment_status
                    paid_amount
                    to_pay_before
                    academy_outfit_id
                    academy_invoice_id
                    type
                    receipt_link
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
    query detailsAcademyParticipant($uniqueInput: UniqueInput!) {
        academyParticipant(uniqueInput: $uniqueInput) {
            academy_group_id
            academy_guardian_id
            birth_date
            gender
            image {
                url
            }
            last_name
            name
            note
            special_price
            special_price_type
            status
        }
    }
`;
gql`
    query participantsNames(
        $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput
    ) {
        academyParticipants(
            academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
        ) {
            data {
                name
                last_name
                academy_participant_id
            }
        }
    }
`;

//----------------------------Get Absent Participants------------------------
gql`
    query GetAbsentParticipants(
        $paginationInput: PaginationInput
        $academyParticipantFindOptionsInput: AcademyParticipantFindOptionsInput
        $academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput
    ) {
        academyParticipants(
            paginationInput: $paginationInput
            academyParticipantFindOptionsInput: $academyParticipantFindOptionsInput
        ) {
            data {
                academy_participant_id
                name
                last_name
                academy_guardian {
                    first_name
                    last_name
                    phone
                }
                attendance(
                    AcademyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
                ) {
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
