export type UnpaidInvoice = {
    id: string;
    academy_invoice_id?: string;
    participantName: string;
    parentName?: string;
    parentPhone?: string;
    amount: number;
    currency?: string;
    month: number;
    year: number;
    createdAt: Date;
    type?: string;
};

export type TimeRange = 'DAY' | 'WEEK' | 'MONTH' | 'YEAR';

export type UnpaidInvoicesModalProps = {
    open: boolean;
    onClose: () => void;
    timeRange: TimeRange;
};
