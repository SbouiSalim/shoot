import i18n from '@/utils/i18n.ts';
import { ApolloError } from '@apollo/client';

import { toast } from 'sonner';

export const getErrorMessage = (error: ApolloError, duration?: number) => {
    toast.error(error.graphQLErrors?.[0]?.message, {
        description: error.graphQLErrors?.[0]?.extensions?.errorCode
            ? i18n.t(
                  `Errors.${error.graphQLErrors?.[0]?.extensions?.errorCode?.toString()}`,
              )
            : error.graphQLErrors?.[0]?.extensions?.errorCode?.toString(),
        duration: duration || 5000,
    });
};
