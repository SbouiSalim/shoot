type FlexType =
    | {
          flexLeft: number;
          flexRight: number;
      }
    | {
          flexLeft?: undefined;
          flexRight?: undefined;
      };

export type ContainerProps = {
    visibilityLeft?: boolean;
    height?: string | number;
    m?: number | string;
    gap?: string | number;
    children: React.ReactNode[];
} & FlexType;
