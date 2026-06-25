function WarningIcon({ fill = 'none', height = '23', width = '23' }) {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 23 23"
            fill={fill}
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M11.5 7.66663V11.5M11.5 15.3333H11.5096M21.0834 11.5C21.0834 16.7927 16.7927 21.0833 11.5 21.0833C6.20729 21.0833 1.91669 16.7927 1.91669 11.5C1.91669 6.20723 6.20729 1.91663 11.5 1.91663C16.7927 1.91663 21.0834 6.20723 21.0834 11.5Z"
                stroke="#D92D20"
                strokeWidth="1.91667"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
export default WarningIcon;
