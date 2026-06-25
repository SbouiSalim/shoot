import { MouseEventHandler } from 'react';

import { useNavigate } from 'react-router-dom';

import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import {
    Avatar,
    Box,
    Divider,
    IconButton,
    ListItemText,
    Typography,
    Zoom,
} from '@mui/material';

import { ListItemButton } from './styles';

import { Column, Row } from '@/components';
import { Images, Svgs } from '@/constants';
import { useAuth, useTheme } from '@/hooks';

export const Bottom = ({
    extended,
    ShowModal,
}: {
    extended: boolean;
    ShowModal: MouseEventHandler<HTMLButtonElement>;
}) => {
    const { darkMode } = useTheme();
    const navigate = useNavigate();
    const { adminView, switchAdminView, User } = useAuth();
    return (
        <>
            {User?.is_admin && (
                <ListItemButton onClick={switchAdminView}>
                    <Box>
                        <Svgs.SwitchProfile
                            fill={darkMode ? 'white' : 'black'}
                        />
                    </Box>
                    {extended && (
                        <ListItemText
                            primary={adminView ? 'Manager View' : 'Admin View'}
                            primaryTypographyProps={{
                                whiteSpace: 'nowrap',
                                typography: 'body1',
                                textAlign: 'start',
                                marginInlineStart: '10px',
                            }}
                        />
                    )}
                </ListItemButton>
            )}

            <Divider sx={{ marginX: 1 }} />
            <Row
                onClick={() => navigate('/settings/profile')}
                gap={2}
                px={'12px'}
                alignItems="center"
                minHeight={60}
                sx={{ cursor: 'pointer' }}
            >
                <Avatar
                    src={User?.profile_image?.url || Images.Avatar}
                    sx={{ width: 35, height: 35 }}
                />
                {extended && (
                    <>
                        <Zoom in={extended} appear>
                            <Column flex={1}>
                                <Typography variant="body2" whiteSpace="nowrap">
                                    {User?.first_name}
                                </Typography>
                                <Typography color="grey" variant="body2">
                                    {adminView ? 'admin' : 'manager'}
                                </Typography>
                            </Column>
                        </Zoom>
                        <IconButton onClick={ShowModal} disableRipple>
                            <ExitToAppIcon
                                sx={{
                                    cursor: 'pointer',
                                }}
                            />
                        </IconButton>
                    </>
                )}
            </Row>
        </>
    );
};
