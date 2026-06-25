import { AcademyParticipantStatusEnum } from '@/graphql/types';

export type ItemProps =
    | {
          __typename?: 'AcademyParticipant';
          academy_participant_id: string;
          name?: string | null;
          last_name?: string | null;
          status: AcademyParticipantStatusEnum;
          special_price?: number | null;
          created_at: Date;
          image?: {
              __typename?: 'File';
              url: string;
          } | null;
          academy_group?: {
              __typename?: 'AcademyGroup';
              academy_group_id: string;
              color?: string | null;
              name?: string | null;
          } | null;
      }
    | undefined;

export type FormEdit = {
    CIN: string;
    email: string;
    lastName: string;
    firstName: string;
    job?: string | null;
    note?: string | null;
    phone: string;
    secondPhone?: string | null;
};
