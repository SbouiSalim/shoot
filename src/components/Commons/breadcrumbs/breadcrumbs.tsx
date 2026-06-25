import { FC, memo, useEffect, useMemo, useState } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

import { NavigateBefore, NavigateNext } from '@mui/icons-material';
import { Link, Breadcrumbs as MuiBreadcrumbs, Typography } from '@mui/material';

import { useTheme } from '@/hooks';
import { useTranslation } from '@/hooks';

import { getLabelsFromPath } from './breadcrumbs.utils';

export const Breadcrumbs: FC = memo(() => {
    const location = useLocation();
    const { dir } = useTheme();
    const navigate = useNavigate();
    const { t } = useTranslation('URL');
    //state
    const [data, setData] = useState<Array<string>>([]);

    //useMemo
    const separator = useMemo(() => {
        if (dir === 'rtl') {
            return <NavigateBefore fontSize="small" sx={{ mt: '4px' }} />;
        }
        return <NavigateNext fontSize="small" sx={{ mt: '4px' }} />;
    }, [dir]);

    //useEffect
    useEffect(() => {
        const list = getLabelsFromPath(location);
        setData(list);
    }, [location]);

    //functions
    const onClickItem =
        (index: number) =>
        (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
            event.preventDefault();
            const page = (data.length - (index + 1)) * -1;
            navigate(page);
        };

    //render
    const renderItem = () => {
        return data.map((item, index) => {
            if (t(item) === '-') return;
            if (index + 1 === data.length) {
                return (
                    <Typography
                        key={index}
                        fontSize={18}
                        fontWeight="400"
                        sx={{
                            textTransform: 'capitalize',
                            maxWidth: '200px',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                        }}
                        color="text.primary"
                    >
                        {t(item).startsWith('URL.') ? item : t(item)}
                    </Typography>
                );
            }
            return (
                <Link
                    key={index}
                    underline="hover"
                    color="inherit"
                    href="#"
                    fontSize={18}
                    fontWeight="400"
                    sx={{
                        textTransform: 'capitalize',
                    }}
                    onClick={onClickItem(index)}
                >
                    {t(item).startsWith('URL.') ? item : t(item)}
                </Link>
            );
        });
    };

    return (
        <MuiBreadcrumbs separator={separator} aria-label="breadcrumb">
            {renderItem()}
        </MuiBreadcrumbs>
    );
});
