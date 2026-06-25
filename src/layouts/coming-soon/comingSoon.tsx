import { Box, Typography } from '@mui/material';

const ComingSoon = () => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            textAlign="center"
            color="text.primary"
        >
            <Typography variant="h1" gutterBottom>
                Coming Soon
            </Typography>
            <Typography variant="h6" gutterBottom>
                This feature is under development and will be available soon.
            </Typography>
        </Box>
    );
};

export default ComingSoon;
