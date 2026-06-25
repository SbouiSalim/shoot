import { gql } from '@apollo/client';

//----------------------------Create Academy Guardian------------------------
gql`
    mutation createAcademyGuardian(
        $createAcademyGuardianInput: CreateAcademyGuardianInput!
    ) {
        createAcademyGuardian(
            createAcademyGuardianInput: $createAcademyGuardianInput
        ) {
            first_name
            last_name
            academy_guardian_id
        }
    }
`;

//----------------------------Get list Academy Guardians------------------------
gql`
    query academyGuardians(
        $academyGuardianFindOptionsInput: AcademyGuardianFindOptionsInput
        $paginationInput: PaginationInput
    ) {
        academyGuardians(
            academyGuardianFindOptionsInput: $academyGuardianFindOptionsInput
            paginationInput: $paginationInput
        ) {
            data {
                academy_guardian_id
                created_at
                first_name
                last_name
                phone
                second_phone
                email
                job
                note
                identifier
            }
            pageInfo {
                pageCount
                totalCount
            }
        }
    }
`;

//----------------------------Update Academy Guardian------------------------
gql`
    mutation updateAcademyGuardian(
        $updateAcademyGuardianInput: UpdateAcademyGuardianInput!
    ) {
        updateAcademyGuardian(
            updateAcademyGuardianInput: $updateAcademyGuardianInput
        ) {
            first_name
            last_name
        }
    }
`;

//----------------------------Delete Academy Guardian------------------------
gql`
    mutation deleteAcademyGuardian($uniqueInput: UniqueInput!) {
        deleteAcademyGuardian(uniqueInput: $uniqueInput) {
            first_name
            last_name
        }
    }
`;

gql`
    query AcademyGuardian(
        $uniqueInput: UniqueInput!
        $paginationInput: PaginationInput
    ) {
        academyGuardian(uniqueInput: $uniqueInput) {
            email
            first_name
            last_name
            participants {
                data {
                    academy_participant_id
                    name
                    last_name
                    image {
                        url
                    }
                    status
                    special_price
                    academy_group {
                        academy_group_id
                        color
                        name
                    }
                    created_at
                }
                pageInfo {
                    pageCount
                    totalCount
                }
            }
            identifier
            job
            phone
            second_phone
            note
            invoices(paginationInput: $paginationInput) {
                data {
                    academy_invoice_id
                    paid_amount
                    amount_to_pay
                    year
                    month
                    is_delivered
                    payment_status
                    created_at
                    academy_participant {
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
gql`
    query detailsGuadian($uniqueInput: UniqueInput!) {
        academyGuardian(uniqueInput: $uniqueInput) {
            email
            first_name
            last_name
            phone
            second_phone
            job
            note
            academy_guardian_id
            identifier
        }
    }
`;
