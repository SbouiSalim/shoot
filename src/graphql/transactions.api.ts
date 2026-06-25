import { gql } from '@apollo/client';

gql`
    mutation AddManualPaymentToEvent(
        $addPaymentStadiumEventInput: AddPaymentInput!
    ) {
        addManualPaymentToEvent(
            addPaymentStadiumEventInput: $addPaymentStadiumEventInput
        ) {
            created_at
        }
    }
`;

gql`
    mutation updateStadiumTransaction(
        $updateStadiumTransactionInput: UpdateStadiumTransactionInput!
    ) {
        updateStadiumTransaction(
            updateStadiumTransactionInput: $updateStadiumTransactionInput
        ) {
            created_at
        }
    }
`;
gql`
    mutation cancelStadiumTransaction($uniqueInput: UniqueInput!) {
        cancelStadiumTransaction(uniqueInput: $uniqueInput) {
            created_at
        }
    }
`;
