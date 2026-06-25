export default function Outfit({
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
                d="M4 7L6 5C6 5 7 4 8 4C9 4 9.5 4.5 10 5C10.5 5.5 11 6 12 6C13 6 13.5 5.5 14 5C14.5 4.5 15 4 16 4C17 4 18 5 18 5L20 7V10L18 11V21H6V11L4 10V7Z"
                stroke={fill}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
