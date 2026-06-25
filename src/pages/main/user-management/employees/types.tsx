export type ItemProps = {
    __typename?: 'StadiumEmployment';
    created_at: Date;
    stadium_employment_id: string;
    optional_last_name?: string | null;
    optional_name?: string | null;
    optional_identifier?: string | null;
    user_id?: string | null;
    salary: number;
    optional_phone_number?: string | null;
    optional_email?: string | null;
    stadium_role?: {
        __typename?: 'StadiumRole';
        name: string;
    } | null;
    employee?: {
        __typename?: 'User';
        email: {
            __typename?: 'Email';
            email_value: string;
        };
    } | null;
    stadium_role_id?: string | null;
};

export type FormProps = {
    firstName: string;
    type: 'External' | 'Internal' | '';
    lastName: string;
    email: string;
    phoneNumber: string;
    roleId: string;
    salary: string;
    userId: string;
    isActive: boolean;
};
