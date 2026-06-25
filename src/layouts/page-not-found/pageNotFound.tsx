import { useNavigate } from 'react-router-dom';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Typography } from '@mui/material';

import { Button, Column, Row } from '@/components';
import { Svgs } from '@/constants';
import { useTheme } from '@/hooks';

const PageNotFound = () => {
    const { dir } = useTheme();
    const navigate = useNavigate();
    return (
        <Row
            justifyContent="center"
            alignItems="center"
            height="100%"
            flexWrap="wrap-reverse"
        >
            <Column gap={2}>
                <Typography color="secondary" fontWeight="bold">
                    404 Error
                </Typography>
                <Typography variant="h1">Page Not Found</Typography>
                <Typography variant="h6" fontWeight="200" maxWidth={580}>
                    Sorry, the page you are looking for doesn't exist or has
                    been moved. Go back to home.
                </Typography>
                <Row gap={1}>
                    <Button
                        variant="contained"
                        color="inherit"
                        onClick={() => navigate(-1)}
                        startIcon={
                            <ArrowBackRoundedIcon
                                sx={{
                                    rotate: dir === 'rtl' ? '180deg' : '0deg',
                                }}
                            />
                        }
                    >
                        Go Back
                    </Button>
                    <Button variant="contained" onClick={() => navigate('/')}>
                        Take me home
                    </Button>
                </Row>
            </Column>
            <Column>
                <Svgs.NotFound />
            </Column>
        </Row>
    );
};

export default PageNotFound;
