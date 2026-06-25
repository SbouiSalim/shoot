export const getStatusColor = (status: string): string => {
    switch (status?.toUpperCase()) {
        case 'ACTIVE':
            return 'rgba(76, 175, 80, 0.1)'; // Green
        case 'ACCEPTED':
            return 'rgba(76, 175, 80, 0.1)'; // Green
        case 'INACTIVE':
            return 'rgba(255, 193, 7, 0.1)'; // Orange
        case 'BLOCKED':
            return 'rgba(244, 67, 54, 0.1)'; // Red
        case 'PENDING':
            return 'rgba(54, 98, 227, 0.1)'; // Blue
        case 'REJECTED':
            return 'rgba(122, 30, 118, 0.1)'; // Purple
        case 'IN_REVIEW':
            return 'rgba(247, 144, 9, 0.1)'; // Orange
        case 'UPDATE_REQUESTED':
            return 'rgba(255, 215, 0, 0.1)'; // Yellow
        case 'CANCELED':
            return 'rgba(244, 67, 54, 0.1)'; // Red
        case 'FAILED':
            return 'rgba(244, 67, 54, 0.1)'; // Red
        case 'IN_PROGRESS':
            return 'rgba(54, 98, 227, 0.1)'; // Blue
        case 'SUCCEDED':
            return 'rgba(76, 175, 80, 0.1)'; // Green
        case 'DELIVERED':
            return 'rgba(76, 175, 80, 0.1)'; // Green
        case 'IGNORED':
            return 'rgba(255, 193, 7, 0.1)'; // Orange
        case 'PAID':
            return 'rgba(76, 175, 80, 0.1)'; // Green
        case 'EXPIRED':
            return 'rgba(244, 67, 54, 0.1)'; // Red
        case 'ENDED':
            return 'rgba(244, 67, 54, 0.1)'; // Red
        default:
            return 'rgba(0, 0, 0, 0.05)'; // Grey for unknown status
    }
};
