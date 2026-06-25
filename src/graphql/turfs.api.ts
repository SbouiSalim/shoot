import { gql } from '@apollo/client';

gql`
    query myTurf(
        $paginationInput: PaginationInput
        $turfFindOptionsInput: TurfFindOptionsInput
    ) {
        findAllTurf(
            paginationInput: $paginationInput
            turfFindOptionsInput: $turfFindOptionsInput
        ) {
            data {
                created_at
                updated_at
                turf_id
                name
                description
                width
                length
                players_capacity
                price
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
    query getTurf($turfFindOptionsInput: TurfFindOptionsInput) {
        findAllTurf(turfFindOptionsInput: $turfFindOptionsInput) {
            data {
                turf_id
                name
                description
                width
                length
                players_capacity
                price
                status
                type
            }
        }
    }
`;

gql`
    mutation createTurf($input: CreateTurfInput!) {
        createTurf(createTurfInput: $input) {
            name
        }
    }
`;

gql`
    mutation UpdateTurf($updateTurfInput: UpdateTurfInput!) {
        updateTurf(updateTurfInput: $updateTurfInput) {
            description
        }
    }
`;

gql`
    mutation updateMyTurfStatus($input: UniqueInput!) {
        updateMyTurfStatus(uniqueInput: $input) {
            status
        }
    }
`;
