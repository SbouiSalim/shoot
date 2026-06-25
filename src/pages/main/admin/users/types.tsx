export type itemProps = {
    __typename?: 'User' | undefined;
    last_name: string;
    user_id: string;
    created_at: Date;
    first_name: string;
    email: {
        __typename?: 'Email' | undefined;
        is_validated: boolean;
        email_value: string;
    };
};
