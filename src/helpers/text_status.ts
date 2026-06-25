export const getTextStatusColor = (status: string): string => {
    switch (status?.toUpperCase()) {
        case 'ACTIVE':
            return '#2e7d32'; // Green
        case 'ACCEPTED':
            return '#2e7d32'; // Green
        case 'INACTIVE':
            return '#b28704'; // Orange
        case 'BLOCKED':
            return '#d32f2f'; // Red
        case 'PENDING':
            return '#3662E3'; // Blue
        case 'REJECTED':
            return '#7A1E76'; // Purple
        case 'IN_REVIEW':
            return '#b28704'; // Orange
        case 'UPDATE_REQUESTED':
            return '#FFD700'; // Yellow
        case 'CANCELED':
            return '#d32f2f'; // Red
        case 'FAILED':
            return '#d32f2f'; // Red
        case 'IN_PROGRESS':
            return ''; // Blue
        case 'SUCCEDED':
            return '#2e7d32'; // Green
        case 'DELIVERED':
            return '#2e7d32'; // Green
        case 'IGNORED':
            return '#b28704'; // Orange
        case 'PAID':
            return '#2e7d32'; // Green
        case 'EXPIRED':
            return '#d32f2f'; // Red
        case 'ENDED':
            return '#d32f2f';
        default:
            return '#E0E0E0'; // Grey for unknown status
    }
};
