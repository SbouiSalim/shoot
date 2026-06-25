export type AbsentParticipant = {
    id: string;
    participantName: string;
    parentName?: string;
    parentPhone?: string;
    numberOfAbsentSessions: number;
};

export type TimeRange = 'DAY' | 'WEEK' | 'MONTH' | 'YEAR';

export type AbsentParticipantsModalProps = {
    open: boolean;
    onClose: () => void;
    timeRange: TimeRange;
};
