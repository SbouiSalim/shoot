import { ReactNode } from 'react';

import { Box, Toolbar } from '@mui/material';

import { Row } from '@/components';

import { CustomAppBar } from './header.styles';

const Header = (props: {
    Start?: ReactNode;
    End?: ReactNode;
    Center?: ReactNode;
}) => {
    const { Start, End } = props;
    return (
        <CustomAppBar elevation={0} position="static">
            <Toolbar sx={{ height: '100%' }}>
                <Row
                    justifyContent="space-between"
                    width="100%"
                    alignItems="center"
                >
                    <Box>{Start}</Box>
                    <Box>{End}</Box>
                </Row>
            </Toolbar>
        </CustomAppBar>
    );
};

export { Header };
