import { useNavigate } from 'react-router-dom';

import { Box, Typography, Zoom } from '@mui/material';

import { Row } from '@/components';
import { Svgs } from '@/constants';
import { useTheme } from '@/hooks';

export const Logo = ({
    open,
    disableNavigation,
    color,
}: {
    open: boolean;
    disableNavigation?: boolean;
    color?: string;
}) => {
    const { theme } = useTheme();
    const navigate = useNavigate();
    return (
        <Row
            sx={{
                ...(!disableNavigation ? { cursor: 'pointer' } : {}),
                alignItems: open ? 'center' : 'start',
                width: open ? '155px' : '40px',
                transition: 'width 0.5s',
            }}
            onClick={() => {
                !disableNavigation && navigate('/');
            }}
            width="auto"
        >
            <Box>
                <Svgs.Icon width={40} height={40} />
            </Box>
            <Zoom in={open} appear>
                <Typography
                    variant="h5"
                    sx={{
                        color: color ? color : theme.palette.text.primary,
                        display: open ? 'inline' : 'none',
                    }}
                >
                    Shoot
                </Typography>
            </Zoom>
        </Row>
    );
};
