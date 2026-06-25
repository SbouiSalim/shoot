/* eslint-disable @typescript-eslint/no-explicit-any */
import { TurfStatusEnum, TurfTypeEnum } from '@/graphql/types';

export type turfProps = {
    length?: number | null | undefined;
    width?: number | null | undefined;
    turf_id: string;
    price: number;
    players_capacity?: number | null | undefined;
    created_at: any;
    name: string;
    status: TurfStatusEnum;
    type?: TurfTypeEnum | null | undefined;
};
