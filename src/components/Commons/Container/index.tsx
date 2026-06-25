import { FC, memo, useMemo } from 'react';

import { Box, Slide, useMediaQuery } from '@mui/material';

import { ContainerProps } from './types';

import { useTheme } from '@/hooks';

const ANIMATION_DURATION = 400;

const Container: FC<ContainerProps> = memo((props) => {
    const { visibilityLeft, height, flexLeft, flexRight, children, gap } =
        props;
    const { theme, dir } = useTheme();
    const md = useMediaQuery(theme.breakpoints.down('md'));

    if (children.length !== 2) return null;

    const mainContainerStyles = useMemo(
        () => ({
            display: 'flex',
            height: height || '100%',
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
            [theme.breakpoints.down('md')]: {
                flexDirection: 'column',
            },
        }),
        [height, theme.breakpoints],
    );

    const leftBoxWidth = useMemo(() => {
        if (!visibilityLeft) return '100%';
        if (!flexLeft || !flexRight) return '100%';
        return `${(flexLeft / (flexLeft + flexRight)) * 100}%`;
    }, [visibilityLeft, flexLeft, flexRight]);

    const rightBoxWidth = useMemo(() => {
        if (!visibilityLeft) return md ? '100%' : '0px';
        if (!flexRight || !flexLeft) return '100%';
        return `${(flexRight / (flexLeft + flexRight)) * 100}%`;
    }, [visibilityLeft, flexLeft, flexRight, md]);

    const slideDirection = useMemo(
        () => (md ? 'left' : dir === 'rtl' ? 'right' : 'left'),
        [md, dir],
    );

    return (
        <Box sx={mainContainerStyles}>
            <Box
                width={leftBoxWidth}
                sx={{
                    flex: flexLeft,
                    transition: `all ${ANIMATION_DURATION}ms ease-in-out`,
                }}
            >
                {children[0]}
            </Box>
            <Box
                sx={{
                    marginInlineStart: visibilityLeft ? gap || 2 : 0,
                    transition: `all ${ANIMATION_DURATION}ms ease-in-out`,
                    width: rightBoxWidth,
                    opacity: visibilityLeft ? 1 : 0,
                    height: visibilityLeft ? 'auto' : 0,
                    overflow: 'hidden',
                    [theme.breakpoints.down('md')]: {
                        margin: 0,
                        borderRadius: 0,
                        paddingTop: 0,
                        paddingBottom: 0,
                        height: visibilityLeft ? '100dvh' : 0,
                        marginInlineStart: 0,
                        marginTop: visibilityLeft ? gap || 2 : 0,
                    },
                }}
            >
                <Slide
                    direction={slideDirection}
                    in={visibilityLeft}
                    appear
                    easing={{
                        enter: theme.transitions.easing.easeInOut,
                        exit: theme.transitions.easing.easeInOut,
                    }}
                    style={{
                        flex: flexRight || 1,
                        height: visibilityLeft ? '100%' : 0,
                        transformOrigin: dir === 'rtl' ? 'right' : 'left',
                    }}
                    timeout={ANIMATION_DURATION}
                >
                    <Box height={visibilityLeft ? '100%' : 0}>
                        {children[1]}
                    </Box>
                </Slide>
            </Box>
        </Box>
    );
});

Container.displayName = 'Container';

export { Container };
