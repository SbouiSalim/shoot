import { MyStadiumEventQuery } from '@/graphql/types';

export enum PresenceStatus {
    PRESENT = 'PRESENT',
    ABSENT = 'ABSENT',
    LEAVE = 'LEAVE',
}

export type Props = {
    data?: NonNullable<
        MyStadiumEventQuery['myStadiumEvent']
    >['attendance']['data'];
    loading: boolean;
    pageCount: number;
    refetch: () => void;
};
