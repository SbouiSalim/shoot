import { Box, CircularProgress } from '@mui/material';

const Loading = () => {
    return (
        <Box
            height="100dvh"
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
        >
            <CircularProgress variant="indeterminate" color="primary" />
        </Box>
    );
};

export default Loading;
