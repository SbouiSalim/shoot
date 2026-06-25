function FilterIcon({
    fill = '#E6E6E6',
    height = '20',
    width = '20',
}: {
    fill?: string;
    height?: string | number;
    width?: string | number;
}) {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M5 10H15M2.5 5H17.5M7.5 15H12.5"
                stroke={fill}
                strokeWidth="1.67"
                strokeLinecap="round"
                stroke-linejoin="round"
            />
        </svg>
    );
}

export default FilterIcon;
