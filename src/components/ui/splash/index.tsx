import { Box, CircularProgress } from '@mui/material';

const Splash = () => {
    return (
        <Box
            height="100dvh"
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
        >
            <CircularProgress
                variant="indeterminate"
                color="secondary"
                style={{ marginTop: 32 }}
            />
        </Box>
    );
};
export default Splash;
