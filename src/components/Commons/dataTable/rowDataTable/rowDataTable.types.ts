/* eslint-disable @typescript-eslint/no-explicit-any */
type ImageProps = { type: 'image'; isVisible?: boolean } & {
    src: string;
    width?: number;
    height?: number;
};
type TextProps = { type: 'text'; isVisible?: boolean } & {
    label?: string | number;
};
type StatusProps = { type: 'status'; isVisible?: boolean } & {
    variant?: 'filled' | 'outlined';
    isVisible?: boolean;
    label?: string | number;
    color?: string;
    icon?: JSX.Element | null;
    textColor?: string;
    minWidth?: number | string;
    borderRadius?: number | string;
    fontWeight?: string | number;
    fontSize?: string | number;
    onClick?: () => void;
};
type ReactNodeProps = { type: 'reactNode'; isVisible?: boolean } & {
    node: React.ReactNode;
};
type AccordionProps = { type: 'accordion'; isVisible?: boolean };
type ActionsProps = { type: 'actions'; isVisible?: boolean } & {
    buttons: Array<{
        btn?: JSX.Element | null;
        icon?: JSX.Element | null;
        onClick?: (item?: any) => void | any;
        disable?: boolean;
    }>;
};

export type ItemRowDataTableProps = {
    // type?: any | null;
    // label?: string | null;
    isSelected?: boolean;
    align?: 'left' | 'center' | 'right' | 'justify' | 'inherit';
    permissions?: Array<any>;
    name?: string;
    minWidth?: number;
    marginRight?: number;
    marginLeft?: number;
} & (
    | ImageProps
    | TextProps
    | StatusProps
    | AccordionProps
    | ActionsProps
    | ReactNodeProps
);

export type RowDataTableProps = {
    subData?: { data: Array<any>; subFields: Array<ItemRowDataTableProps> };
    fields?: Array<ItemRowDataTableProps>;
    onClickItemRow?: () => void;
    onClickItemRowDetails?: () => void;
    onClickSubItemRow?: (item: any) => any;
    direction?: 'ltr' | 'rtl';
    columnName?: string;
    minHeight?: number | null;
    active?: boolean;
    selected?: boolean;
    defaultPointer?: boolean;
};
