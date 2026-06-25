import { ReactNode } from 'react';

import { Typography } from '@mui/material';

import { Row } from '../Flex';

export const Label = ({
    Title,
    children,
    hide = false,
    dir,
}: {
    Title: string;
    children: ReactNode;
    hide?: boolean;
    dir?: 'ltr' | 'rtl';
}) => {
    if (hide) return null;
    return (
        <Row alignItems="center" gap={1} dir={dir}>
            <Typography fontWeight="bold">{Title}</Typography>: {children}
        </Row>
    );
};
