import { MyStadiumEventQuery } from '@/graphql/types';

export type Props = {
    data?: NonNullable<
        MyStadiumEventQuery['myStadiumEvent']
    >['attendance']['data'];
    loading: boolean;
    page: number;
    onChange: (page: number) => void;
    pageCount: number;
    perPage: number;
    refetch: () => void;
};

export enum PresenceStatus {
    PRESENT = 'PRESENT',
    ABSENT = 'ABSENT',
    LEAVE = 'LEAVE',
}
