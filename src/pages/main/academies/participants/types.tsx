import {
    AcademyParticipantsQuery,
    AcademyParticipantStatusEnum,
    GenderEnum,
    SpecialPriceTypeEnum,
} from '@/graphql/types';

export type FormProps = {
    name: string;
    last_name?: string;
    academy_group_id: string;
    academy_guardian_id_Search: string;
    special_price_type?: SpecialPriceTypeEnum;
    image?: string;
    status?: AcademyParticipantStatusEnum | '';
    academy_guardian_id: string;
    special_price?: string | '';
    birth_date: Date | '';
    gender: GenderEnum | '';
    note?: string;
};
export type FormGuardianProps = {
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

export type ItemProps =
    | AcademyParticipantsQuery['academyParticipants']['data'][0]
    | null;
export enum ParticipantStatusEnum {
    ACTIVE = 'ACTIVE',
    BLOCKED = 'BLOCKED',
    INACTIVE = 'INACTIVE',
}
