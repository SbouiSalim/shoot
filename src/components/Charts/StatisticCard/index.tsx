import { Paper, Typography } from '@mui/material';

import { Status } from './styles';

import { StatisticCardProps } from './types';

import { Column, Row } from '@/components';

export const StatisticCard = ({
    title,
    value,
    status,
    statusLabel,
    onClick,
    clickable = false,
}: StatisticCardProps) => (
    <Paper 
        sx={{ 
            flex: 1, 
            position: 'relative', 
            padding: 2,
            cursor: clickable ? 'pointer' : 'default',
            transition: 'all 0.2s ease-in-out',
            '&:hover': clickable ? {
                transform: 'translateY(-2px)',
                boxShadow: 3,
            } : {},
        }}
        onClick={onClick}
    >
        <Row>
            <Column flex={1}>
                <Row>
                    <Typography
                        component="span"
                        variant="subtitle2"
                        flex={1}
                        sx={{
                            color: 'text.secondary',
                            fontSize: '0.875rem',
                        }}
                    >
                        {title}
                    </Typography>
                </Row>
                <Typography
                    variant="h4"
                    component="span"
                    fontWeight={400}
                    whiteSpace="nowrap"
                >
                    {value}
                </Typography>
            </Column>
            {status && (
                <Status
                    sx={{
                        marginTop: 'auto',
                        alignSelf: (theme) =>
                            theme.direction === 'rtl'
                                ? 'flex-start'
                                : 'flex-end',
                    }}
                    status={status}
                >
                    {statusLabel}
                </Status>
            )}
        </Row>
    </Paper>
);
