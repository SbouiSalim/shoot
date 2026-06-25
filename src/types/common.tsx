export type BoxProps = {
    id?: string;
    children?: React.ReactNode;
    dir?: 'rtl' | 'ltr' | 'auto';
    gap?: string | number;
    height?: string | number;
    maxHeight?: string | number;
    minHeight?: string | number;
    width?: string | number;
    maxWidth?: string | number;
    minWidth?: string | number;
    margin?: string | number;
    padding?: string | number;
    flexDirection?: React.CSSProperties['flexDirection'] | undefined;
    alignItems?: React.CSSProperties['alignItems'] | undefined;
    style?: React.CSSProperties | undefined;
    className?: string | undefined;
};
export type FormValues = { email: string };
