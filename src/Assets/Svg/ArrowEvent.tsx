function ArrowEvent({
    fill = 'none',
    height = '15',
    width = '51',
}: {
    fill?: string;
    height?: string | number;
    width?: string | number;
}) {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 51 15"
            fill={fill}
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M50.525 8.3072C50.9155 7.91668 50.9155 7.28352 50.525 6.89299L44.161 0.52903C43.7705 0.138505 43.1373 0.138505 42.7468 0.52903C42.3563 0.919554 42.3563 1.55272 42.7468 1.94324L48.4037 7.6001L42.7468 13.257C42.3563 13.6475 42.3563 14.2806 42.7468 14.6712C43.1373 15.0617 43.7705 15.0617 44.161 14.6712L50.525 8.3072ZM0.182129 8.6001H49.8179V6.6001H0.182129V8.6001Z"
                fill="#5945BB"
            />
        </svg>
    );
}

export default ArrowEvent;
