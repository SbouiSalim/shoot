export type EditEventDatesProps = {
    start_date_time: Date | undefined;
    end_date_time: Date | undefined;
    onUpdate: (data: {
        start_date_time: Date | string;
        end_date_time: Date | string;
    }) => void;
};
