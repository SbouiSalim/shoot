/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch, SetStateAction } from 'react';

import { AuthNextStepEnum, GetMyProfileQuery } from '@/graphql/types';
import { ApolloError } from '@apollo/client';

export type SignInProps = {
    token: string;
    refreshToken: string;
};

export type AuthProviderProps = {
    children: React.ReactNode;
};

export type RegistrationForm = {
    confirm_password: string;
    email: string;
    first_name: string;
    last_name: string;
    password: string;
    user_name: string;
};

export type UpdateForm = {
    confirm_password: string;
    old_password: string;
    password: string;
};

type ProfileType = GetMyProfileQuery['getMyProfile'];

export type UserProps = ProfileType | null | undefined;

export type AuthResponse = {
    token?: string | null;
    refresh_token?: string | null;
    next_step?: AuthNextStepEnum;
    email?: string | null;
};

export type AuthContextType = {
    User: UserProps;
    handleNextStep: (
        AuthResponse: AuthResponse,
        state?: Record<string, any>,
    ) => void;
    swicthProfile: (
        id: string,
        onError?: (error?: ApolloError) => void,
    ) => void;
    validateToken: () => void;
    Loading?: boolean;
    adminView: boolean;
    switchAdminView: () => void;
    setLoading: Dispatch<SetStateAction<boolean>>;
    SignOut: () => void;
    RefetchProfile: () => Promise<void>;
};
