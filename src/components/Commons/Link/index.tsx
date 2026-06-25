import { ReactNode } from 'react';

import { useNavigate } from 'react-router-dom';

import { Link as MuiLink, SxProps, Theme } from '@mui/material';

export const Link = ({
    children,
    href,
    replace,
    state,
    sx,
    ...rest
}: {
    children: ReactNode;
    href: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    state?: any;
    replace?: boolean;
    sx?: SxProps<Theme>;
}) => {
    const navigate = useNavigate();
    return (
        <MuiLink
            sx={{ cursor: 'pointer', ...sx }}
            onClick={() => {
                navigate(href, { replace, state });
            }}
            {...rest}
        >
            {children}
        </MuiLink>
    );
};
