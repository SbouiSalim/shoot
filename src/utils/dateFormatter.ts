export const formatMonthYear = (date: Date | string, locale: string = 'en') => {
    const dateToFormat = new Date(date);
    return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
    }).format(dateToFormat);
};
