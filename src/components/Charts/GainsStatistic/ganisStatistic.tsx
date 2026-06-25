import { FC } from 'react';

import { Paper } from '@mui/material';

import { useTheme } from '@/hooks';

import { GainsStatisticsProps } from './gainsStatistic.types';

import { ApexOptions } from 'apexcharts';
import Chart from 'react-apexcharts';

export const GanisStatistic: FC<GainsStatisticsProps> = ({ gains, labels }) => {
    const { theme, darkMode } = useTheme();

    const chartOptions = (
        labels: string[],
        isDarkMode: boolean,
        primaryColor: string,
    ): ApexOptions => ({
        chart: {
            height: 350,
            type: 'line',
            zoom: {
                enabled: false,
            },
            toolbar: {
                show: false,
            },
        },
        legend: {
            show: false,
        },
        dataLabels: {
            enabled: false,
        },
        stroke: {
            curve: 'smooth',
        },
        xaxis: {
            categories: labels,
            labels: {
                style: {
                    colors: primaryColor,
                },
            },
        },
        yaxis: {
            labels: {
                style: {
                    colors: primaryColor,
                },
            },
        },
        tooltip: {
            theme: isDarkMode ? 'dark' : 'light',
        },
    });

    const primaryTextColor = theme.palette.text.primary;

    return (
        <Paper>
            <Chart
                options={chartOptions(labels, darkMode, primaryTextColor)}
                series={gains.map((item) => ({
                    name: item.name,
                    data: item.data,
                }))}
                type="line"
                height={340}
                width="100%"
            />
        </Paper>
    );
};
