import { FC } from 'react';

import { Box } from '@mui/material';

import { ImageContainerAnimated } from './styles';

import { ImagesProps } from './types';

import { Images } from '@/constants';
import { useTheme } from '@/hooks';

const Image: FC<ImagesProps> = (props) => {
    const {
        key,
        borderRadius,
        objectFit,
        flex,
        width,
        height,
        alt,
        src,
        srcAssets,
        animate,
        aspectRatio,
        transitionSeconds,
        rtlFlip,
        sx,
        ...rest
    } = props;

    const { dir } = useTheme();

    const containerStyle = {
        width,
        height: height,
        aspectRatio,
        display: 'block',
        lineHeight: 0,
        flex,
    };

    const imageElement = (
        <Box
            component="img"
            src={srcAssets ? Images?.[srcAssets] : src || Images.defaultImage}
            alt={alt || ''}
            sx={{
                borderRadius,
                objectFit: objectFit,
                width: width,
                height: height,
                transform: rtlFlip && dir === 'rtl' ? 'scaleX(-1)' : undefined,
                display: 'block',
                verticalAlign: 'top',
            }}
        />
    );

    if (animate) {
        return (
            <ImageContainerAnimated
                key={key}
                style={containerStyle}
                transitionSeconds={transitionSeconds}
            >
                {imageElement}
            </ImageContainerAnimated>
        );
    }

    return (
        <Box {...rest} sx={sx} style={containerStyle} key={key}>
            {imageElement}
        </Box>
    );
};

export { Image };
