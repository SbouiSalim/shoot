import { StadiumStatusEnum } from '@/graphql/types';

export type ItemProp = {
    __typename?: 'Stadium' | undefined;
    description?: string | null | undefined;
    email?: string | null | undefined;
    is_default: boolean;
    name: string;
    number?: string | null | undefined;
    stadium_id: string;
    status: StadiumStatusEnum;
};
