import { Box, BoxProps, styled } from '@mui/material';

const APP_BAR_SIZE = 64;
const HEADER_TABLE_SIZE = 50;
const MARGIN_SIZE = 48;
const TOTAL_HEADER = APP_BAR_SIZE + HEADER_TABLE_SIZE + MARGIN_SIZE;

export const Container = styled(Box)<
    BoxProps & { height?: number | string; background?: string }
>(({ theme, height, background }) => ({
    display: 'flex',
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing(1),
    padding: theme.spacing(2),
    borderRadius: 12,
    backgroundColor: theme.palette.common.white || background,
    minHeight: height || `calc(100dvh - ${TOTAL_HEADER}px)`,
}));
