import {
    ForgotPasswordByEmailInput,
    ForgotPasswordByUserNameInput,
} from '@/graphql/types';

export type formProps = ForgotPasswordByEmailInput &
    ForgotPasswordByUserNameInput & { type: 'Email' | 'UserName' };
