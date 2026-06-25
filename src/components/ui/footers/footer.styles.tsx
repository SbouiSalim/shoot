import { AppBarProps, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const Container = styled(Box)<AppBarProps>({
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    padding: 10,
    borderRadius: 0,
});
