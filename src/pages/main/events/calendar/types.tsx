import { StadiumEventApprovalStatusEnum } from '@/graphql/types';
import { EventInput } from '@fullcalendar/core/index.js';

export interface StadiumEventExtendedProps {
    approval_status: StadiumEventApprovalStatusEnum;
    eventId: string;
    amount_to_pay: number | null;
    paid_amount: number | null;
    description: string | null;
    userName: string | null;
    userEmail: string | null;
    coachName: string | null;
    coachLastName: string | null;
    groupName: string | null;
}

export interface StadiumCalendarEvent extends EventInput {
    eventId: string;
    title: string;
    start: Date;
    end: Date;
    backgroundColor: string;
    borderColor: string;
    extendedProps: StadiumEventExtendedProps;
}

export type Event = StadiumCalendarEvent;
