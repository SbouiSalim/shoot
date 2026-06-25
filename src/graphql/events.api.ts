import { gql } from '@apollo/client';

//----------------------------getMyMatchReservation------------------------
gql`
    query getMyMatchReservation(
        $paginationInput: PaginationInput
        $stadiumEventFindOptionsInput: StadiumEventFindOptionsInput
    ) {
        currentStadiumMatchReservations(
            paginationInput: $paginationInput
            stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
        ) {
            data {
                stadium_event_id
                stadium_event_type
                name
                status
                approval_status
                start_date_time
                end_date_time
                created_for {
                    first_name
                    last_name
                    email {
                        email_value
                    }
                    profile_image {
                        url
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

//------------------------------------getCurrentStadiumEvents------------------------------------

gql`
    query getCurrentStadiumEvents(
        $stadiumEventFindOptionsInput: StadiumEventFindOptionsInput
    ) {
        currentStadiumEvents(
            stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
        ) {
            data {
                name
                extended_end_date_time
                start_date_time
                approval_status
                stadium_event_id
                description
                amount_to_pay
                paid_amount
                coach {
                    optional_last_name
                    optional_name
                }
                academy_group {
                    name
                }
                created_for {
                    user_name
                    email {
                        email_value
                    }
                }
            }
        }
    }
`;

//------------------------------------Create Match Reservation------------------------------------

gql`
    mutation createStadiumEvent($input: CreateStadiumEventInput!) {
        createStadiumEvent(createStadiumEventInput: $input) {
            created_at
        }
    }
`;
//------------------------------------Create Match Reservation------------------------------------

gql`
    mutation CreateStadiumEventWithGroup(
        $input: CreateStadiumEventWithGroupInput!
    ) {
        createStadiumEventWithGroup(createStadiumEventWithGroupInput: $input) {
            paid_amount
        }
    }
`;
//------------------------------------Create Match Reservation------------------------------------

gql`
    query getStadiumEventGroups(
        $stadiumEventGroupFindOptionsInput: StadiumEventGroupFindOptionsInput
        $paginationInput: PaginationInput
    ) {
        stadiumEventGroups(
            stadiumEventGroupFindOptionsInput: $stadiumEventGroupFindOptionsInput
            paginationInput: $paginationInput
        ) {
            data {
                title
                paid_amount
                amount_to_pay
                amount_to_pay_without_discount
                created_at
                stadium_event_group_id
                amount_to_pay
                amount_to_pay_without_discount
                completed_events_count
                type

                status
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;
gql`
    mutation AddPaymentEventGroup(
        $addPaymentStadiumEventGroupInput: AddPaymentInput!
    ) {
        addManualPaymentToEventGroup(
            addPaymentStadiumEventGroupInput: $addPaymentStadiumEventGroupInput
        ) {
            stadium_event_group_id
        }
    }
`;
//------------------------------------Create Match Reservation------------------------------------
gql`
    query getStadiumEventGroup(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
        $transactionsPaginationInput2: PaginationInput
    ) {
        stadiumEventGroup(uniqueInput: $uniqueInput) {
            stadium_events(
                paginationInput: $paginationInput
                stadiumEventFindOptionsInput: {
                    sortOption: { field: start_date_time, order: asc }
                }
            ) {
                data {
                    turf {
                        name
                    }
                    name
                    order_in_group
                    end_date_time
                    start_date_time
                    stadium_event_id
                    status
                    approval_status
                }
                pageInfo {
                    pageCount
                    totalCount
                }
            }
            title
            amount_to_pay
            completed_events_count
            status
            amount_to_pay_without_discount
            client_optional_name
            paid_amount
            created_at
            client_optional_phone
            transactions(paginationInput: $transactionsPaginationInput2) {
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
//------------------------------------Create Match Reservation------------------------------------
gql`
    query getMyEvents(
        $paginationInput: PaginationInput
        $stadiumEventFindOptionsInput: StadiumEventFindOptionsInput
    ) {
        currentStadiumEvents(
            paginationInput: $paginationInput
            stadiumEventFindOptionsInput: $stadiumEventFindOptionsInput
        ) {
            data {
                updated_at
                amount_to_pay
                approval_status
                client_optional_name
                client_optional_phone
                created_at
                end_date_time
                start_date_time
                stadium_event_id
                name
                stadium_event_type
                paid_amount
                created_for {
                    first_name
                    last_name
                }
                stadium_event_group {
                    client_optional_name
                    client_optional_phone
                }
                status
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;

gql`
    query myStadiumEvent(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
        $academyEventAttendanceFindOptionsInput: AcademyEventAttendanceFindOptionsInput
    ) {
        myStadiumEvent(uniqueInput: $uniqueInput) {
            created_at
            created_by_id
            stadium_event_id
            stadium_id
            stadium_event_type
            name
            client_optional_name
            client_optional_phone
            description
            status
            approval_status
            start_date_time
            end_date_time
            extended_end_date_time
            amount_to_pay
            amount_to_pay_without_discount
            transactions(
                paginationInput: {}
                StadiumTransactionFindOptionsInput: {}
            ) {
                data {
                    payment_method
                    amount
                    created_at
                    status
                    stadium_transaction_id
                    issued_at
                }
                pageInfo {
                    pageCount
                    totalCount
                }
            }
            coach {
                employee {
                    first_name
                    last_name
                }
                optional_name
            }
            attendance(
                paginationInput: $paginationInput
                AcademyEventAttendanceFindOptionsInput: $academyEventAttendanceFindOptionsInput
            ) {
                data {
                    presence_status
                    note
                    academy_participant {
                        name
                        last_name
                        image {
                            url
                        }
                        status
                        academy_participant_id
                    }
                    academy_event_attendance_id
                }
                pageInfo {
                    pageCount
                    totalCount
                }
            }
            paid_amount
            turf {
                turf_id
            }
        }
    }
`;
//------------------------------------Update Status of Stadium Event------------------------------------
gql`
    mutation UpdateStadiumEventStatus(
        $updateStadiumEventStatusInput: UpdateStadiumEventStatusInput!
    ) {
        updateStadiumEventStatus(
            updateStadiumEventStatusInput: $updateStadiumEventStatusInput
        ) {
            created_at
        }
    }
`;
//------------------------------------Update  Stadium Event------------------------------------
gql`
    mutation UpdateStadiumEvent(
        $updateStadiumEventInput: UpdateStadiumEventInput!
    ) {
        updateStadiumEvent(updateStadiumEventInput: $updateStadiumEventInput) {
            created_at
        }
    }
`;
//------------------------------------Cancel  Stadium Event Group------------------------------------
gql`
    mutation CancelStadiumEventGroup($uniqueInput: UniqueInput!) {
        cancelStadiumEventGroup(uniqueInput: $uniqueInput) {
            updated_at
        }
    }
`;

gql`
    mutation deleteStadiumEventGroup($uniqueInput: UniqueInput!) {
        deleteStadiumEventGroup(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;
gql`
    mutation deleteStadiumEvent($uniqueInput: UniqueInput!) {
        deleteStadiumEvent(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;
