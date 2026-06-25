import { useEffect, useState } from 'react';

import { Outlet } from 'react-router-dom';

import { Box, useMediaQuery } from '@mui/material';

import { Main } from './styles';

import { Image, LangSelect, Logo, Row, ThemeSwitch } from '@/components';
import { Images, Svgs } from '@/constants';
import { useTheme } from '@/hooks';

const Auth = () => {
    const { theme } = useTheme();
    const [open, setOpen] = useState(false);
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

    useEffect(() => {
        setOpen(true);
    }, []);

    return (
        <Row height={'100%'} bgcolor={theme.palette.background.paper}>
            <Main>
                {isSmallScreen ? (
                    <Box
                        sx={{
                            justifyContent: 'start',
                            alignItems: 'center',
                        }}
                    >
                        <Svgs.Icon2 />
                    </Box>
                ) : (
                    <Row justifyContent="left" dir="ltr">
                        <Logo open={open} disableNavigation />
                    </Row>
                )}
                <Outlet />
                <Row
                    width={'100%'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                >
                    <LangSelect />
                    <ThemeSwitch />
                </Row>
            </Main>
            <Box
                sx={{
                    minHeight: '100dvh',
                    backgroundImage: `url(${Images.stadium})`,
                    backgroundSize: 'cover',
                    [theme.breakpoints.down('md')]: {
                        display: 'none',
                    },
                }}
                position="relative"
                display={'flex'}
                flex={1}
            >
                <Image
                    src={Images.webApp}
                    color="secondary"
                    width="40vw"
                    alt="image"
                    style={{
                        position: 'absolute',
                        top: '50%',
                        right: '0',
                        transform: 'translate(0%, -50%)',
                        zIndex: 10,
                    }}
                />
            </Box>
        </Row>
    );
};

export default Auth;
