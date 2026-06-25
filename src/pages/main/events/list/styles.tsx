import { alpha, Box, Menu, MenuProps, Paper, styled } from '@mui/material';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';

import {
    StadiumEventApprovalStatusEnum,
    StadiumEventStatusEnum,
} from '@/graphql/types';

export const StyledMenu = styled((props: MenuProps) => (
    <Menu
        elevation={0}
        anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
        }}
        transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
        }}
        {...props}
    />
))(({ theme }) => ({
    '& .MuiPaper-root': {
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
        borderTopRightRadius: 0,
        borderTopLeftRadius: 0,
        marginTop: theme.spacing(0),
        width: 'auto',
        // minWidth: 131,
        backgroundColor: theme.palette.background.paper,
        color:
            theme.palette.mode === 'light'
                ? 'rgb(55, 65, 81)'
                : theme.palette.grey[300],
        boxShadow:
            'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
        '& .MuiMenu-list': {
            padding: '0px 0',
        },
        '& .MuiMenuItem-root': {
            '& .MuiSvgIcon-root': {
                fontSize: 18,
                color: theme.palette.text.secondary,
                marginRight: theme.spacing(1.5),
            },
            '&:active': {
                backgroundColor: alpha(
                    theme.palette.primary.main,
                    theme.palette.action.selectedOpacity,
                ),
            },
        },
    },
}));

export const BoxSearch = styled(Paper)(({ theme }) => ({
    background: theme.palette.background.paper,
    display: 'flex',
    gap: 25,
    flexWrap: 'wrap',
    [theme.breakpoints.down('md')]: {
        flexDirection: 'column',
        gap: 5,
        padding: '12px',
    },
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        gap: 10,
        padding: '12px',
    },
}));
export const DateRange = styled(DateRangePicker)(({ theme }) => ({
    '& .MuiOutlinedInput-root': {
        height: '40px',
    },
    ' & fieldset.MuiOutlinedInput-notchedOutline': {
        border: '1px solid #343434',
    },
    [theme.breakpoints.down('md')]: {
        flexDirection: 'column',
        gap: 10,
        padding: '12px',
    },
    [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        gap: 10,
        padding: '12px',
    },
}));

export const StadiumEventApprovalStatus = styled(Box)<{
    status?: StadiumEventApprovalStatusEnum;
}>(({ theme, status = 'DEFAULT' }) => {
    let color: string = '#B42318';
    switch (status) {
        case 'ACCEPTED':
            color = 'green';
            break;
        case 'PENDING':
            color = 'orange';
            break;
        case 'EXPIRED':
            color = '#B42318';
            break;
        default:
            color = 'grey';
            break;
    }

    return {
        background: theme.palette.mode === 'dark' ? '#262626' : '#EAEAEA',
        color: color,
        padding: '2px 15px',
        height: '22px',
        borderRadius: '16px',
        minWidth: '86px',
        textAlign: 'center',
        alignContent: 'center',
    };
});

export const StadiumEventStatus = styled(Box)<{
    status?: StadiumEventApprovalStatusEnum | StadiumEventStatusEnum;
}>(({ theme, status }) => {
    let color: string;

    switch (status) {
        case 'ACCEPTED':
        case 'ACTIVE':
            color = 'green';
            break;
        case 'CANCELED':
        case 'ENDED':
        case 'EXPIRED':
            color = '#B42318';
            break;
        case 'PENDING':
        case 'INACTIVE':
            color = 'orange';
            break;
        default:
            color = 'grey';
            break;
    }

    return {
        background: theme.palette.mode === 'dark' ? '#262626' : '#EAEAEA',
        color: color,
        padding: '2px 15px',
        height: '22px',
        borderRadius: '16px',
        minWidth: '86px',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    };
});
