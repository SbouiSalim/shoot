import { useEffect, useState } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import MenuIcon from '@mui/icons-material/Menu';
import { Box, IconButton, Paper, Typography } from '@mui/material';

import {
    Breadcrumbs,
    Column,
    Footer,
    Header,
    LangSelect,
    Logo,
    ModalConfirmation,
    NavBar,
    Row,
    StadiumSelect,
    ThemeSwitch,
} from '@/components';
import { useAuth, useTranslation } from '@/hooks';
import StadiumOwner from '@/pages/main/my-stadiums/create/steps/stadiumOwner';
import { NavSections } from '@/utils/config';

import { Bottom } from './Bottom';
import { Top } from './Top';

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    const [extended, setExtended] = useState(!localStorage.getItem('extended'));
    const [isOpen, setIsOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);

    const { SignOut, adminView, User } = useAuth();
    const { t } = useTranslation('NavList');
    const navigate = useNavigate();
    const { pathname } = useLocation();
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);
    const toggleDrawer = () => {
        setIsOpen((prev) => !prev);
    };
    const ShowModal = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.stopPropagation();
        setModalOpen(true);
    };

    const End = (
        <Row alignItems="center" gap={2}>
            <Row
                gap={2}
                sx={(theme) => ({
                    [theme.breakpoints.down('sm')]: {
                        display: 'none',
                    },
                })}
            >
                <StadiumSelect />
                <LangSelect />
                <ThemeSwitch />
            </Row>
        </Row>
    );
    ///-----------------------------------------------------Already Existing User--------------------------------------------------------------------
    if (!User?.is_new) {
        return (
            <Column minHeight="100dvh">
                <Row flex={1}>
                    <NavBar
                        data={NavSections({ adminView, t, navigate, User })}
                        open={isOpen}
                        extended={extended}
                        toggleDrawer={toggleDrawer}
                        Top={
                            <Top
                                extended={extended}
                                setExtended={setExtended}
                            />
                        }
                        Bottom={
                            <Bottom extended={extended} ShowModal={ShowModal} />
                        }
                    />
                    <Column flex={1}>
                        <Header
                            Start={
                                <Row alignItems="center" gap={2}>
                                    <IconButton
                                        onClick={toggleDrawer}
                                        disableRipple
                                        sx={(theme) => ({
                                            color: theme.palette.text.primary,
                                            [theme.breakpoints.up('sm')]: {
                                                display: 'none',
                                            },
                                        })}
                                    >
                                        <MenuIcon />
                                    </IconButton>
                                    <Breadcrumbs />
                                </Row>
                            }
                            End={End}
                        />
                        <Paper
                            sx={{
                                flex: 1,
                                borderRadius: 0,
                                backgroundColor: 'transparent',
                                borderBottom: 'none',
                                display: 'flex',
                                padding: 0,
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                            }}
                        >
                            <Box p={3} height={'100%'}>
                                {children}
                            </Box>
                            <Footer />
                        </Paper>
                    </Column>
                </Row>
                <ModalConfirmation
                    title="Signing Out !"
                    message="Are you sure you want to sign out?"
                    textButtonLeft="Cancel"
                    textButtonRight="Sign Out"
                    onClickLeft={() => setModalOpen(false)}
                    onClickRight={SignOut}
                    handleClose={() => setModalOpen(false)}
                    open={modalOpen}
                />
            </Column>
        );
    }
    ///--------------------------------------------------------New User-----------------------------------------------------------------
    return (
        <Column gap={3}>
            <Header
                Start={<Logo open={extended} />}
                End={
                    <Row alignItems="center" gap={2}>
                        {End}
                        <Column flex={1}>
                            <Typography
                                variant="body2"
                                color="white"
                                whiteSpace="nowrap"
                            >
                                {User?.first_name}
                            </Typography>
                        </Column>
                        <IconButton onClick={ShowModal} disableRipple>
                            <ExitToAppIcon
                                sx={{
                                    cursor: 'pointer',
                                }}
                            />
                        </IconButton>
                    </Row>
                }
            />
            <Box p={2} flex={1}>
                <StadiumOwner />
            </Box>
            <ModalConfirmation
                title="Signing Out !"
                message="Are you sure you want to sign out?"
                textButtonLeft="Cancel"
                textButtonRight="Sign Out"
                onClickLeft={() => setModalOpen(false)}
                onClickRight={SignOut}
                handleClose={() => setModalOpen(false)}
                open={modalOpen}
            />
        </Column>
    );
};

export default MainLayout;
