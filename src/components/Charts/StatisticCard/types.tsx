export type StatisticCardProps = {
    title: string;
    value: string | number;
    status?: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'ABSENT' | 'PRESENT';
    statusLabel?: string;
    onClick?: () => void;
    clickable?: boolean;
};
