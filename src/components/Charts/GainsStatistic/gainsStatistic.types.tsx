import { PathString } from 'react-hook-form';

export type GainsStatisticsProps = {
    labels: Array<PathString>;
    gains: Array<{ name: string; data: number[] }>;
};
