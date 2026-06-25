export default function Attendance({
    fill = '#E2E2E2',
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
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M14 12V8C14 6.89543 13.1046 6 12 6C10.8954 6 10 6.89543 10 8V12M10 10H14M8 15H16M8 18H12M7 22H17C19.2091 22 21 20.2091 21 18V6C21 3.79086 19.2091 2 17 2H7C4.79086 2 3 3.79086 3 6V18C3 20.2091 4.79086 22 7 22Z"
                stroke={fill}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
