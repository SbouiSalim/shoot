import { useMemo, useState } from 'react';

import { Paper, Typography } from '@mui/material';
import { keyframes } from '@mui/system';

import { StyledButton, StyledButtonGroup } from './styles';

import { TimeRange } from './types';

import { Button, Column, GanisStatistic, Row } from '@/components';
import { StatisticCard } from '@/components/Charts/StatisticCard';
import { AbsentParticipantsModal, UnpaidInvoicesModal } from '@/components/ui';
import { StadiumStats, useCurrentStadiumStatsQuery } from '@/graphql/types';
import { useTranslation } from '@/hooks';

import moment from 'moment';

export const Home = () => {
    // 🕺 Animation keyframes
    const jumpWiggle = keyframes`
    0%, 75%, 100% { transform: translateY(0) rotate(0); }
    80% { transform: translateY(-5px) rotate(-2deg); }
    85% { transform: translateY(-5px) rotate(2deg); }
    90% { transform: translateY(-5px) rotate(-1deg); }
    95% { transform: translateY(-5px) rotate(1deg); }
  `;
    const { t } = useTranslation('Statistic');
    const [selected, setSelected] = useState<TimeRange>('MONTH');
    const [unpaidInvoicesModalOpen, setUnpaidInvoicesModalOpen] =
        useState(false);
    const [absentParticipantsModalOpen, setAbsentParticipantsModalOpen] =
        useState(false);

    const calculateDateRange = (option: TimeRange) => {
        let start: moment.Moment;
        let end: moment.Moment;

        switch (option) {
            case 'DAY':
                start = moment().subtract(24, 'hours');
                end = moment();
                break;
            case 'WEEK':
                start = moment().subtract(7, 'days');
                end = moment();
                break;
            case 'MONTH':
                start = moment().subtract(1, 'month');
                end = moment();
                break;
            case 'YEAR':
                start = moment().subtract(12, 'months');
                end = moment();
                break;
            default:
                start = moment().clone().startOf('day');
                end = moment().clone().endOf('day');
        }

        return {
            start: start.toDate(),
            end: end.toDate(),
        };
    };

    const dateRange = useMemo(() => calculateDateRange(selected), [selected]);

    const { data, error } = useCurrentStadiumStatsQuery({
        variables: {
            currentStadiumStatsInput: {
                start: dateRange.start,
                end: dateRange.end,
                unit: TimeRange[selected].unit,
            },
        },
        errorPolicy: 'all',
    });

    const handleClick = (value: TimeRange) => {
        setSelected(value);
    };

    const formatChartData = (
        groupedData: StadiumStats['grouped_net_income'],
    ) => {
        const { start, end } = calculateDateRange(selected);
        let range: string[] = [];
        switch (TimeRange[selected].unit) {
            case 'MONTH':
                range = Array.from(
                    { length: moment(end).diff(moment(start), 'months') + 1 },
                    (_, i) => moment(start).add(i, 'months').format('YYYY-MM'),
                );
                break;
            case 'DAY':
                range = Array.from(
                    { length: moment(end).diff(moment(start), 'days') + 1 },
                    (_, i) => moment(start).add(i, 'days').format('YYYY-MM-DD'),
                );
                break;
            case 'HOUR':
                range = Array.from(
                    { length: moment(end).diff(moment(start), 'hours') + 1 },
                    (_, i) =>
                        moment(start)
                            .add(i, 'hours')
                            .format('YYYY-MM-DD HH:00'),
                );
                break;
            default:
                break;
        }

        const fullData = range.map((label) => {
            const dataPoint = groupedData.find((item) => {
                const { year, month, day, hour } = item;
                switch (TimeRange[selected].unit) {
                    case 'MONTH':
                        return label === `${year}-${month}`;
                    case 'DAY':
                        return (
                            label ===
                            `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                        );
                    case 'HOUR':
                        return (
                            label ===
                            `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} ${hour}:00`
                        );
                    default:
                        return false;
                }
            });

            return {
                label,
                net_income: dataPoint?.net_income || 0,
                total_income: dataPoint?.total_income || 0,
                total_outcome: dataPoint?.total_outcome || 0,
            };
        });

        const labels = fullData.map((item) => item.label);
        const netIncome = fullData.map((item) => item.net_income);
        const totalIncome = fullData.map((item) => item.total_income);
        const totalOutcome = fullData.map((item) => item.total_outcome);

        return {
            labels,
            series: [
                { name: t('NetIncome'), data: netIncome },
                { name: t('TotalIncome'), data: totalIncome },
                { name: t('TotalOutcome'), data: totalOutcome },
            ],
        };
    };

    // Handle error case when no stadium is selected
    if (
        error &&
        error.graphQLErrors.some(
            (err) => err.extensions?.errorCode === '403.432566',
        )
    ) {
        return (
            <Column gap={4}>
                <Row>
                    <StyledButtonGroup variant="contained">
                        {Object.keys(TimeRange).map((key) => (
                            <StyledButton
                                key={key}
                                className={
                                    selected === key ? 'Mui-selected' : ''
                                }
                                onClick={() => handleClick(key as TimeRange)}
                            >
                                {t(TimeRange[key as TimeRange].label)}
                            </StyledButton>
                        ))}
                    </StyledButtonGroup>
                </Row>
                <Column gap={2}>
                    <Row gap={2}>
                        <StatisticCard title={t('TotalInvoices')} value={0} />
                        <StatisticCard title={t('PaidInvoices')} value={0} />
                    </Row>
                    <Row gap={2}>
                        <StatisticCard
                            title={t('PendingEvents')}
                            value={0}
                            status="PENDING"
                            statusLabel={t('PENDING')}
                        />
                        <StatisticCard
                            title={t('PresentParticipants')}
                            value={0}
                            status="PRESENT"
                            statusLabel={t('PRESENT')}
                        />
                        <StatisticCard
                            title={t('AbsentParticipants')}
                            value={0}
                            status="ABSENT"
                            statusLabel={t('ABSENT')}
                        />
                    </Row>
                </Column>
                <Column>
                    <GanisStatistic
                        gains={[
                            { name: t('NetIncome'), data: [] },
                            { name: t('TotalIncome'), data: [] },
                            { name: t('TotalOutcome'), data: [] },
                        ]}
                        labels={[]}
                    />
                </Column>
            </Column>
        );
    }

    const chartData = formatChartData(
        data?.currentStadiumStats?.grouped_net_income || [],
    );

    return (
        <Column gap={4}>
            <Row justifyContent="space-between">
                <StyledButtonGroup variant="contained" disableElevation>
                    {Object.keys(TimeRange).map((key) => (
                        <StyledButton
                            key={key}
                            className={selected === key ? 'Mui-selected' : ''}
                            onClick={() => handleClick(key as TimeRange)}
                        >
                            {t(TimeRange[key as TimeRange].label)}
                        </StyledButton>
                    ))}
                </StyledButtonGroup>
                <Paper
                    sx={{
                        backgroundColor: 'background.paper',
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        padding: '8px 16px',
                        boxShadow: 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        animation: `${jumpWiggle} 7s ease-in-out infinite`,
                        '&:hover': {
                            animationPlayState: 'paused',
                        },
                    }}
                >
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 500, color: 'text.primary' }}
                    >
                        {t('getApp')}
                    </Typography>

                    <Button
                        variant="contained"
                        size="small"
                        onClick={() =>
                            window.open(
                                'https://drive.google.com/file/d/1NxItqxuADMWPytjtE4lrh93dKf-P0gAk/view?usp=drive_link',
                                '_blank',
                            )
                        }
                    >
                        {t('DownloadAPK')}
                    </Button>
                </Paper>
            </Row>
            <Column gap={2}>
                <Row gap={2}>
                    <StatisticCard
                        title={t('TotalInvoices')}
                        value={data?.currentStadiumStats?.total_invoices || 0}
                    />
                    <StatisticCard
                        title={t('PaidInvoices')}
                        value={data?.currentStadiumStats?.paid_invoices || 0}
                    />
                    <StatisticCard
                        title={t('UnpaidInvoices')}
                        value={
                            (data?.currentStadiumStats?.total_invoices || 0) -
                            (data?.currentStadiumStats?.paid_invoices || 0)
                        }
                        onClick={() => setUnpaidInvoicesModalOpen(true)}
                        clickable={true}
                    />
                </Row>
                <Row gap={2}>
                    <StatisticCard
                        title={t('PendingEvents')}
                        value={data?.currentStadiumStats?.pending_events || 0}
                        status="PENDING"
                        statusLabel={t('PENDING')}
                    />
                    <StatisticCard
                        title={t('PresentParticipants')}
                        value={
                            data?.currentStadiumStats?.present_participants || 0
                        }
                        status="PRESENT"
                        statusLabel={t('PRESENT')}
                    />
                    <StatisticCard
                        title={t('AbsentParticipants')}
                        value={
                            data?.currentStadiumStats?.absent_participants || 0
                        }
                        status="ABSENT"
                        statusLabel={t('ABSENT')}
                        onClick={() => setAbsentParticipantsModalOpen(true)}
                        clickable={true}
                    />
                </Row>
            </Column>
            <Column>
                <GanisStatistic
                    gains={chartData.series}
                    labels={chartData.labels}
                />
            </Column>

            {/* Unpaid Invoices Modal */}
            <UnpaidInvoicesModal
                open={unpaidInvoicesModalOpen}
                onClose={() => setUnpaidInvoicesModalOpen(false)}
                timeRange={selected}
            />

            {/* Absent Participants Modal */}
            <AbsentParticipantsModal
                open={absentParticipantsModalOpen}
                onClose={() => setAbsentParticipantsModalOpen(false)}
                timeRange={selected}
            />
        </Column>
    );
};
