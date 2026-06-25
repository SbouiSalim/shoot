function SwithProfile({
    fill = 'none',
    height = '24',
    width = '24',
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
            <circle
                cx="4.99998"
                cy="3.33333"
                r="1.66667"
                stroke={fill}
                strokeWidth="1.25"
            />
            <ellipse
                cx="5"
                cy="6.66667"
                rx="2.5"
                ry="1.66667"
                stroke={fill}
                strokeWidth="1.25"
            />
            <circle
                cx="15"
                cy="13.3333"
                r="1.66667"
                stroke={fill}
                strokeWidth="1.25"
            />
            <path
                d="M18.3334 10C18.3334 5.39763 14.6024 1.66667 10 1.66667M10 18.3333C5.39765 18.3333 1.66669 14.6024 1.66669 10"
                stroke={fill}
                strokeWidth="1.25"
                strokeLinecap="round"
            />
            <ellipse
                cx="15"
                cy="16.6667"
                rx="2.5"
                ry="1.66667"
                stroke={fill}
                strokeWidth="1.25"
            />
        </svg>
    );
}

export default SwithProfile;
