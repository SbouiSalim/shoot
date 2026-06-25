import { ReactNode } from 'react';

import { Svgs } from '@/constants';
import { StadiumPermissionCodeEnum } from '@/graphql/types';

export type IndexState =
    | Array<{ title: string; index: number | boolean }>
    | undefined;

export type NavBarProps = {
    extended: boolean;
    data: Array<ItemDrawerProps>;
    Top: ReactNode;
    Bottom: ReactNode;
    open: boolean;
    toggleDrawer: (event: React.KeyboardEvent | React.MouseEvent) => void;
};

export type DrawerProps = {
    data: Array<ItemDrawerProps>;
    children: React.ReactNode;
    window?: () => Window;
    toolbar?: React.ReactNode;
    version?: string | null;
};

export type ItemDrawerProps = {
    Icon?: keyof typeof Svgs;
    text: string;
    pathname: string;
    onClick?: () => void;
    items?: Array<Omit<ItemDrawerProps, 'items'>>;
    permissions?: Array<StadiumPermissionCodeEnum>;
    adminRoute?: boolean;
    isOwner?: boolean;
    Academy?: boolean;
    Employment?: boolean;
    hidden?: boolean;
};

export type ItemProps = ItemDrawerProps & {
    isOpen: boolean;
};
