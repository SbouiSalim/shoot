import { UpdatePasswordInput } from '@/graphql/types';

export type formProps = UpdatePasswordInput & {
    showOldPassword: boolean;
    showNewPassword: boolean;
    showConfirmPassword: boolean;
};
