// AuthSecondaryLayout.js
import { useEffect, useState } from 'react';

import { Outlet } from 'react-router-dom';

import { Box, useMediaQuery } from '@mui/material';

import { MainLayout } from './styles';

import { LangSelect, Logo, Row, ThemeSwitch } from '@/components';
import { Svgs } from '@/constants';
import { useTheme } from '@/hooks';

const AuthSecondaryLayout = () => {
    const { theme } = useTheme();
    const [open, setOpen] = useState(false);
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

    useEffect(() => {
        setOpen(true);
    }, []);
    return (
        <Row
            height={'100vh'}
            bgcolor={theme.palette.background.paper}
            sx={{
                [theme.breakpoints.down('sm')]: {
                    height: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                },
            }}
        >
            <MainLayout className="fadeIn">
                {isSmallScreen ? (
                    <Box
                        sx={{
                            justifyContent: 'start',
                        }}
                    >
                        <Svgs.Icon2 />
                    </Box>
                ) : (
                    <Row justifyContent="left" dir="ltr">
                        <Logo color="#fff" open={open} disableNavigation />
                    </Row>
                )}
                <Outlet />
                <Row
                    width={'100%'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                >
                    <LangSelect
                        sx={{
                            color: '#ffffff',
                            borderColor: '#ffffff',
                            '& .MuiInputLabel-root': {
                                color: '#ffffff80',
                            },
                            '& .MuiSelect-icon': {
                                color: '#fff',
                            },
                            '& .MuiOutlinedInput-notchedOutline ': {
                                borderColor: 'rgba(255, 255, 255, 0.23)',
                            },
                        }}
                    />

                    <ThemeSwitch />
                </Row>
            </MainLayout>
        </Row>
    );
};

export default AuthSecondaryLayout;
