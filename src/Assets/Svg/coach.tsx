export default function Coach({
    fill = 'white',
    height = '22',
    width = '22',
}: {
    fill?: string;
    height?: string | number;
    width?: string | number;
}) {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 22 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M13 7V9M13 2.5V1M9 4L8 3M17 4L18 3M9 13C9 14.1046 8.10457 15 7 15C5.89543 15 5 14.1046 5 13C5 11.8954 5.89543 11 7 11C8.10457 11 9 11.8954 9 13ZM7 7H19C20.1046 7 21 7.89543 21 9V9.92963C21 10.5983 20.6658 11.2228 20.1094 11.5937L19.0077 12.3282C18.3506 12.7662 17.5786 13 16.7889 13H13C13 16.3137 10.3137 19 7 19C3.68629 19 1 16.3137 1 13C1 9.68629 3.68629 7 7 7Z"
                stroke={fill}
                strokeWidth="1.5"
                strokeLinecap="round"
                stroke-linejoin="round"
            />
        </svg>
    );
}
