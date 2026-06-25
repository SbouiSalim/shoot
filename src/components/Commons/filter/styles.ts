import { Box, Button, Paper, styled } from '@mui/material';

export const FilterContainer = styled(Paper)<{ $width?: number }>(
    ({ theme, $width }) => ({
        padding: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1),
        position: 'absolute',
        top: 'calc(100% + 8px)',
        insetInlineEnd: 0,
        marginTop: theme.spacing(1),
        zIndex: 1000,
        width: $width || 300,
        boxShadow: theme.shadows[4],
        maxHeight: 'calc(100vh - 400px)',
        minHeight: '200px',
    }),
);

export const FilterHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
}));

export const FilterButton = styled(Button)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    justifyContent: 'center',
    padding: theme.spacing(1, 2),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: '10px',
    height: '45px',
    cursor: 'pointer',
    '&:hover': {
        backgroundColor: theme.palette.action.hover,
    },
}));

export const FilterContent = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    overflowY: 'auto',
    flex: 1,
}));

export const FilterItemContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
}));

export const FilterActions = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'flex-end',
    gap: theme.spacing(1),
    marginTop: theme.spacing(2),
    borderTop: `1px solid ${theme.palette.divider}`,
    paddingTop: theme.spacing(2),
}));
