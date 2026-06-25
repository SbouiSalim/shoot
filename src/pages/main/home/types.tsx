export const TimeRange = {
    DAY: { label: 'DAY', unit: 'HOUR' },
    WEEK: { label: 'WEEK', unit: 'DAY' },
    MONTH: { label: 'MONTH', unit: 'DAY' },
    YEAR: { label: 'YEAR', unit: 'MONTH' },
} as const;

export type TimeRange = keyof typeof TimeRange;
