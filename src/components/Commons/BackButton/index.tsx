import React from 'react';

import { useNavigate } from 'react-router-dom';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { useTheme } from '@mui/material';

import { BackButtonProps } from './types';

import { useTranslation } from '@/hooks';

import { Button } from '../Button/button';

export const BackButton: React.FC<BackButtonProps> = ({
    onBack,
    to,
    label,
    ...buttonProps
}) => {
    const navigate = useNavigate();
    const theme = useTheme();
    const { t } = useTranslation('Common');

    const handleClick = () => {
        if (onBack) {
            onBack();
        } else if (to) {
            navigate(to);
        } else {
            navigate(-1);
        }
    };

    return (
        <Button
            onClick={handleClick}
            sx={{
                borderRadius: '50px',
                borderColor: theme.palette.divider,
                py: 1,
                minWidth: 'auto',
                ...buttonProps.sx,
            }}
            variant="outlined"
            startIcon={<ArrowBackRoundedIcon />}
            {...buttonProps}
        >
            {label || t('Back')}
        </Button>
    );
};
