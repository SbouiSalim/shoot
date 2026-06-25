import { json2csv } from 'json-2-csv';
import moment from 'moment';

export const getRandomNumber = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1) + min);

export const parseInteger = (value?: string | number | null) => {
    if (!value) {
        return 0;
    } else if (typeof value === 'number') {
        return value;
    }
    const number = Number.parseInt(value, 10);
    return Number.isNaN(number) ? 0 : number;
};

export const formatNumber = (str: string | number) => {
    if (typeof str === 'number') {
        return str;
    }
    return +str.replace(',', '.');
};
export const hexToRGB = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);

    if (!result) return 'rgb(0,0,0)';

    return `rgb(${parseInt(result[1], 16)},${parseInt(
        result[2],
        16,
    )},${parseInt(result[3], 16)})`;
};
export function getMonthStartAndEnd(currentDate: Date) {
    // Ensure the input is a valid moment object
    const date = moment(currentDate);

    // Start of the month
    const start_date_time = date.clone().startOf('month').toDate();

    // End of the month
    const end_date_time = date.clone().endOf('month').toDate();

    return { start_date_time, end_date_time };
}

export const kFormatter = (value?: number) => {
    const num = value || 0;
    if (num < 1e3) return num;
    if (num >= 1e3 && num < 1e6) return `${(num / 1e3).toFixed(0)}K`;
    if (num >= 1e6 && num < 1e9) return `${(num / 1e6).toFixed(0)}M`;
    if (num >= 1e9 && num < 1e12) return `${(num / 1e9).toFixed(0)}B`;
    if (num >= 1e12) return `${(num / 1e12).toFixed(0)}T`;
    return num;
};

export const uuid = () => {
    let dt = new Date().getTime();
    const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
        /[xy]/g,
        function (c) {
            const r = (dt + Math.random() * 16) % 16 | 0;
            dt = Math.floor(dt / 16);
            return (c == 'x' ? r : (r & 0x3) | 0x8).toString(16);
        },
    );
    return uuid;
};

export const formatDate = (date?: string, returnTime?: boolean) => {
    if (returnTime) {
        return date
            ? moment(date).format('YYYY/MM/DD HH:mm')
            : '----/--/-- --:--';
    }
    return date ? moment(date).format('YYYY/MM/DD') : '----/--/--';
};

export const formatNames = (
    first_name?: string | null,
    last_name?: string | null,
) => {
    return first_name && last_name
        ? `${first_name} ${last_name}`
        : first_name || last_name || '-';
};
export const exportCSV = (data: object[], name: string) => {
    const csv = json2csv(data, {
        delimiter: { field: ';' },
    });
    // Add BOM for UTF-8 encoding to handle Arabic text
    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csv], { type: 'text/csv;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.csv`;
    a.click();
};
