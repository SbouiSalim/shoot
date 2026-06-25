import { gql } from '@apollo/client';

gql`
    query currentStadiumStats(
        $currentStadiumStatsInput: CurrentStadiumStatsInput!
    ) {
        currentStadiumStats(
            currentStadiumStatsInput: $currentStadiumStatsInput
        ) {
            absent_participants

            grouped_net_income {
                month
                net_income
                total_income
                total_outcome
                year
                day
                hour
            }
            paid_invoices
            pending_events
            present_participants
            total_invoices
        }
    }
`;
