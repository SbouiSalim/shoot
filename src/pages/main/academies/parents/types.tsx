import { AcademyGuardiansQuery } from '@/graphql/types';

export type FormProps = {
    search: string;
    CIN: string;
    FirstName: string;
    LastName: string;
    job: string;
    note: string;
    email: string;
    phone: string;
    secondPhone: string;
};
export type ItemProps = AcademyGuardiansQuery['academyGuardians']['data'][0];
