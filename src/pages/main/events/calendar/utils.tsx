import { Event } from './types';

import moment from 'moment';

const MIN_TIME_DIFFERENCE = 61;

export const roundToNearestSegment = (date: Date) => {
    const minutes = moment(date).minutes();
    const roundedMinutes = Math.round(minutes / 15) * 15;
    return moment(date).minutes(roundedMinutes).seconds(0).milliseconds(0);
};

export const isTooCloseToOtherEvents = (
    newEventDate: moment.Moment,
    events: Event[],
) => {
    return events.some((event) => {
        const eventStart = moment(event.start);
        const eventEnd = moment(event.end);

        const timeDiffBefore = eventStart.diff(newEventDate, 'minutes');
        const timeDiffAfter = newEventDate.diff(eventEnd, 'minutes');

        if (timeDiffAfter >= 0 && timeDiffAfter < MIN_TIME_DIFFERENCE) {
            return false;
        }

        return timeDiffBefore >= 0 && timeDiffBefore < MIN_TIME_DIFFERENCE;
    });
};
