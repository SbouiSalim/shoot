import { FC, Fragment, useEffect, useState } from 'react';

import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import {
    Box,
    Collapse,
    Fade,
    List,
    ListItemText,
    SwipeableDrawer,
    Tooltip,
    useMediaQuery,
    useTheme,
} from '@mui/material';

import { Column } from '@/components';
import { Svgs } from '@/constants';
import { StadiumPermissionCodeEnum } from '@/graphql/types';
import { useAuth } from '@/hooks';

import {
    BottomContainer,
    Container,
    ListItemButton,
    MainContainer,
} from './navbar.styles';
import { ItemProps, NavBarProps } from './navbar.types';
import { getPathname } from './utlis';

import { Logo } from '..';

export const NavBar: FC<NavBarProps> = ({
    extended,
    Top,
    Bottom,
    data,
    open,
    toggleDrawer,
}) => {
    const theme = useTheme();
    const SM = useMediaQuery(theme.breakpoints.down('sm'));
    const [list, setList] = useState<Array<ItemProps>>([]);
    const { pathname } = location;

    const { User } = useAuth();
    const validPermission = ({
        permissions,
        adminRoute,
        isOwner,
        Academy,
        Employment,
    }: {
        permissions?: Array<StadiumPermissionCodeEnum>;
        adminRoute?: boolean;
        isOwner?: boolean;
        Academy?: boolean;
        Employment?: boolean;
    }) => {
        if (User?.is_admin && adminRoute) return true;
        if (Academy && !User?.currentStadium?.has_academy_feature) return false;
        if (Employment && !User?.currentStadium?.has_employment_feature)
            return false;
        if (isOwner && User?.currentStadium?.user_id === User?.user_id)
            return true;
        return (
            permissions === undefined ||
            User?.current_stadium_permissions?.data?.some((item) =>
                permissions?.includes(item.stadium_permission_code),
            )
        );
    };

    useEffect(() => {
        const newList: Array<ItemProps> = data.map((item) => {
            const selected = getPathname(pathname, item.pathname);
            return {
                ...item,
                isOpen: selected,
            };
        });
        setList(newList);
    }, [data, list.length, pathname]);

    const renderExpand = (item: ItemProps) => {
        if (item.items && item.isOpen) {
            return <ArrowDropUpIcon />;
        } else if (item.items && !item.isOpen) {
            return <ArrowDropDownIcon />;
        }
        return null;
    };

    const onClickItem = (item: ItemProps) => () => {
        const newList: Array<ItemProps> = list.map((o) => ({
            ...o,
            isOpen: item.pathname === o.pathname ? !o.isOpen : o.isOpen,
        }));
        setList(newList);
        if (item.onClick) {
            item.onClick();
        }
    };

    const renderSubMenu = (item: ItemProps) => {
        if (!item.items) {
            return;
        }
        return (
            <Collapse in={item.isOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {item.items.map((element, index) => {
                        if (
                            !validPermission({
                                adminRoute: element?.adminRoute,
                                permissions: element?.permissions,
                                isOwner: element?.isOwner,
                                Academy: element?.Academy,
                                Employment: element?.Employment,
                            }) &&
                            typeof element.permissions !== 'undefined'
                        )
                            return;
                        const selected = getPathname(
                            pathname,
                            element.pathname,
                        );
                        const Icon =
                            Svgs?.[element?.Icon || item?.Icon || 'Globe'];
                        return (
                            <Tooltip
                                title={extended || SM ? '' : element?.text}
                                placement="right"
                                disableInteractive
                                key={index}
                                TransitionComponent={Fade}
                                TransitionProps={{ timeout: 600 }}
                            >
                                <ListItemButton
                                    selected={selected}
                                    sx={{
                                        marginInlineStart: '15px',
                                        height: 40,
                                        textAlign: 'start',
                                    }}
                                    onClick={element?.onClick}
                                >
                                    <Box>
                                        <Icon
                                            fill={
                                                selected
                                                    ? theme.palette.mode ===
                                                      'light'
                                                        ? '#fff'
                                                        : 'black'
                                                    : theme.palette.mode ===
                                                        'light'
                                                      ? 'black'
                                                      : 'white'
                                            }
                                        />
                                    </Box>
                                    {(extended || SM) && (
                                        <ListItemText
                                            primary={element?.text}
                                            primaryTypographyProps={{
                                                typography: 'body2',
                                                marginInlineStart: '10px',
                                                color: selected
                                                    ? theme.palette.mode ===
                                                      'dark'
                                                        ? '#1E1E1E'
                                                        : '#fff'
                                                    : 'inherit',
                                            }}
                                        />
                                    )}
                                </ListItemButton>
                            </Tooltip>
                        );
                    })}
                </List>
            </Collapse>
        );
    };

    const renderListItem = () => {
        return list
            .filter((item) => !item.hidden) // Filter out hidden items
            .map((item, index) => {
                if (
                    validPermission({
                        adminRoute: item.adminRoute,
                        permissions: item.permissions,
                        isOwner: item.isOwner,
                        Academy: item.Academy,
                        Employment: item.Employment,
                    }) === false ||
                    (!item.items?.some(
                        (x) =>
                            validPermission({
                                adminRoute: x.adminRoute,
                                permissions: x.permissions,
                                isOwner: x.isOwner,
                                Academy: x.Academy || false,
                                Employment: x.Employment || false,
                            }) !== false,
                    ) &&
                        item.items)
                )
                    return;
                const isContainItems = item.items ? true : false;

                const selected =
                    getPathname(pathname, item.pathname) ||
                    (!item.pathname && pathname === '/');
                const Icon = Svgs?.[item?.Icon || 'Globe'];
                return (
                    <Fragment key={index}>
                        <Tooltip
                            title={extended || SM ? '' : item.text}
                            placement="right"
                            disableInteractive
                            TransitionComponent={Fade}
                            TransitionProps={{ timeout: 600 }}
                        >
                            <ListItemButton
                                selected={isContainItems ? false : selected}
                                onClick={onClickItem(item)}
                            >
                                <Box>
                                    <Icon
                                        fill={
                                            isContainItems
                                                ? theme.palette.mode === 'light'
                                                    ? 'black'
                                                    : 'white'
                                                : selected
                                                  ? theme.palette.mode ===
                                                    'light'
                                                      ? '#fff'
                                                      : 'black'
                                                  : theme.palette.mode ===
                                                      'light'
                                                    ? 'black'
                                                    : 'white'
                                        }
                                    />
                                </Box>
                                <Fade in={extended || SM} appear>
                                    <ListItemText
                                        primary={extended ? item.text : ''}
                                        primaryTypographyProps={{
                                            typography: 'body2',
                                            marginInlineStart: '10px',
                                            textAlign: 'start',
                                            color:
                                                selected && !isContainItems
                                                    ? theme.palette.mode ===
                                                      'dark'
                                                        ? '#1E1E1E'
                                                        : '#fff'
                                                    : 'inherit',
                                        }}
                                    />
                                </Fade>
                                {renderExpand(item)}
                            </ListItemButton>
                        </Tooltip>
                        {renderSubMenu(item)}
                    </Fragment>
                );
            });
    };
    if (SM)
        return (
            <SwipeableDrawer
                anchor={'left'}
                PaperProps={{
                    sx: (theme) => ({
                        borderRadius: 0,
                        maxHeight: '100vh',
                        width: '45%',
                        minWidth: '200px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        borderInlineStart: `2px solid ${theme.palette.primary.light}`,
                    }),
                }}
                open={open}
                onClose={toggleDrawer}
                onOpen={toggleDrawer}
            >
                <Logo open={true} />
                <Column width={'100%'} flex={1}>
                    {renderListItem()}
                </Column>
                <BottomContainer>{Bottom}</BottomContainer>
            </SwipeableDrawer>
        );
    return (
        <MainContainer extended={extended} minWidth={'200px'}>
            <Container extended={extended}>
                <Column justifyContent="space-between" minHeight="100vh">
                    <Column>
                        {Top}
                        <Box
                            maxHeight={`calc(100vh - ${User?.is_admin ? '200px' : '130px'})`}
                            overflow="auto"
                        >
                            {renderListItem()}
                        </Box>
                    </Column>
                    <BottomContainer>{Bottom}</BottomContainer>
                </Column>
            </Container>
        </MainContainer>
    );
};
