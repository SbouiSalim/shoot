import { ReactNode } from 'react';

import { StadiumPermissionCodeEnum } from '@/graphql/types';

export type PermissionParams = {
    children: ReactNode;
    RequiredRoles?: Array<StadiumPermissionCodeEnum>;
    AdminRoute?: boolean;
};
