import {
    ApolloClient,
    ApolloLink,
    createHttpLink,
    InMemoryCache,
    split,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { getMainDefinition } from '@apollo/client/utilities';

import { API_BASE_URL, GQL_SERVER_URL } from '../utils/constants';

import createUploadLink from 'apollo-upload-client/createUploadLink.mjs';
import { createClient } from 'graphql-ws';

const retriveToken = () => {
    const token = localStorage.getItem('Access_Token');
    return token ? `Bearer ${token}` : '';
};
const httpLink = createHttpLink({
    fetch,
    uri: API_BASE_URL,
    credentials: 'same-origin',
});

const authLink = setContext((_, { headers }) => {
    return {
        headers: {
            ...headers,
            authorization: retriveToken(),
        },
    };
});

const apolloLink = authLink.concat(httpLink);

const uploadLink = ApolloLink.from([
    authLink,
    createUploadLink({ uri: API_BASE_URL }),
]);
const wsLink = new GraphQLWsLink(
    createClient({
        url: GQL_SERVER_URL || '',
        connectionParams: {
            authorization: retriveToken(),
        },
    }),
);

const splitLink = split(
    ({ query }) => {
        const definition = getMainDefinition(query);
        return (
            definition.kind === 'OperationDefinition' &&
            definition.operation === 'subscription'
        );
    },
    wsLink,
    uploadLink,
);

const finalLink = split(
    ({ query }) => {
        const definition = getMainDefinition(query);
        const fileMutation = [
            'RegisterStadium',
            'updateProfile',
            'updateStadium',
            'createAcademyParticipant',
            'updateAcademyParticipant',
            'createAcademyOutfit',
            'updateAcademyOutfit',
        ];
        return (
            (!!definition.name &&
                fileMutation.includes(definition.name?.value)) ||
            (definition.kind === 'OperationDefinition' &&
                definition.operation === 'subscription')
        );
    },
    splitLink,
    apolloLink,
);
export const client = new ApolloClient({
    link: finalLink,
    cache: new InMemoryCache(),
    defaultOptions: {
        query: {
            fetchPolicy: 'network-only',
        },
        watchQuery: {
            fetchPolicy: 'cache-and-network',
        },
    },
});
