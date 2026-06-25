import { ItemDrawerProps } from '@/components/ui/navbar/navbar.types';
import { Svgs } from '@/constants';
import { UserProps } from '@/context/AuthContext/authContext.types';

export type TabLink = {
    label: string;
    path: string;
    index: number;
    icon: keyof typeof Svgs;
};
export type TabLinks = Array<TabLink>;

export type NavSectionProps = {
    title: string;
    id: string;
    paths: TabLinks;
}[];

type propsType = {
    adminView: boolean;
    t: (text: string) => string;
    navigate: (path: string) => void;
    User?: UserProps;
};
export type NavProps = (props: propsType) => Array<ItemDrawerProps>;
