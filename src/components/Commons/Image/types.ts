import { BoxProps } from '@mui/material';

import { Images } from '@/constants';

export type ImagesProps = React.ImgHTMLAttributes<HTMLImageElement> &
    BoxProps & {
        borderRadius?: number | string;
        objectFit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';
        backgroundColor?: string;
        width?: string | number;
        height?: string | number;
        flex?: number;
        rtlFlip?: boolean;
        alt: string;
        ml?: string | number;
        alignSelf?: string;
        key?: string | number;
        border?: string;
        aspectRatio?: string | number;
    } & (
        | {
              animate?: false;
              transitionSeconds?: never;
          }
        | {
              animate?: true;
              transitionSeconds?: number;
          }
    ) &
    (
        | {
              src: string;
              srcAssets?: never;
          }
        | {
              src?: never;
              srcAssets?: keyof typeof Images;
          }
    );
