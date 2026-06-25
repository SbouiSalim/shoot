import { gql } from '@apollo/client';

gql`
    mutation AddToken($addTokenInput: AddTokenInput!) {
        addToken(addTokenInput: $addTokenInput) {
            device_id
            device_token
        }
    }
`;
