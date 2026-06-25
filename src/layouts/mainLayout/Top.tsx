import { Dispatch, SetStateAction } from 'react';

import { IconButton } from '@mui/material';

import { Logo, Row } from '@/components';
import { Svgs } from '@/constants';
import { useTheme } from '@/hooks';

export const Top = ({
    extended,
    setExtended,
}: {
    extended: boolean;
    setExtended: Dispatch<SetStateAction<boolean>>;
}) => {
    const { dir, darkMode } = useTheme();
    return (
        <Row
            alignItems="center"
            justifyContent="space-between"
            width="100%"
            mt={2}
        >
            <Logo open={extended} />
            <IconButton
                size="medium"
                disableRipple
                aria-label="menu"
                onClick={() => {
                    if (extended) {
                        localStorage.setItem('extended', 'false');
                        setExtended(false);
                    } else {
                        localStorage.removeItem('extended');
                        setExtended(true);
                    }
                }}
                sx={{
                    p: 0,
                    rotate:
                        (extended && dir === 'rtl') ||
                        (!extended && dir === 'ltr')
                            ? '0'
                            : '180deg',
                    transition: 'rotate 0.2s ',
                }}
            >
                <Svgs.Arrow fill={darkMode ? 'white' : 'black'} />
            </IconButton>
        </Row>
    );
};
