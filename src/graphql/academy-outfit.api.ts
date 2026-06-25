import { gql } from '@apollo/client';

//----------------------------Get list Academy Outfits------------------------
gql`
    query academyOutfits(
        $paginationInput: PaginationInput
        $academyOutfitFindOptionsInput: AcademyOutfitFindOptionsInput
        $academyOutfitVariantFindOptionsInput: AcademyOutfitVariantFindOptionsInput
        $variantsPaginationInput: PaginationInput
    ) {
        academyOutfits(
            paginationInput: $paginationInput
            academyOutfitFindOptionsInput: $academyOutfitFindOptionsInput
        ) {
            data {
                created_at
                updated_at
                academy_outfit_id
                title
                description
                price
                stadium_id
                image {
                    file_id
                    url
                }
                variants(
                    paginationInput: $variantsPaginationInput
                    academyOutfitVariantFindOptionsInput: $academyOutfitVariantFindOptionsInput
                ) {
                    data {
                        academy_outfit_variant_id
                        size
                        stock
                        available_stock
                    }
                }
                available_stock
            }
            pageInfo {
                isFirstPage
                isLastPage
                currentPage
                previousPage
                nextPage
                pageCount
                totalCount
            }
        }
    }
`;

gql`
    mutation createAcademyOutfit(
        $createAcademyOutfitInput: CreateAcademyOutfitInput!
    ) {
        createAcademyOutfit(
            createAcademyOutfitInput: $createAcademyOutfitInput
        ) {
            academy_outfit_id
        }
    }
`;

gql`
    mutation updateAcademyOutfit(
        $updateAcademyOutfitInput: UpdateAcademyOutfitInput!
    ) {
        updateAcademyOutfit(
            updateAcademyOutfitInput: $updateAcademyOutfitInput
        ) {
            academy_outfit_id
        }
    }
`;

gql`
    mutation deleteAcademyOutfit($uniqueInput: UniqueInput!) {
        deleteAcademyOutfit(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;

gql`
    mutation createAcademyOutfitVariant(
        $createAcademyOutfitVariantInput: CreateAcademyOutfitVariantInput!
    ) {
        createAcademyOutfitVariant(
            createAcademyOutfitVariantInput: $createAcademyOutfitVariantInput
        ) {
            academy_outfit_variant_id
        }
    }
`;

gql`
    mutation updateAcademyOutfitVariant(
        $updateAcademyOutfitVariantInput: UpdateAcademyOutfitVariantInput!
    ) {
        updateAcademyOutfitVariant(
            updateAcademyOutfitVariantInput: $updateAcademyOutfitVariantInput
        ) {
            created_at
        }
    }
`;

gql`
    mutation deleteAcademyOutfitVariant($uniqueInput: UniqueInput!) {
        deleteAcademyOutfitVariant(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;

gql`
    mutation sellOutfitToParticipant(
        $sellOutfitToParticipantInput: SellOutfitToParticipantInput!
    ) {
        sellOutfitToParticipant(
            sellOutfitToParticipantInput: $sellOutfitToParticipantInput
        ) {
            receipt_link
        }
    }
`;
