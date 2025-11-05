import React from "react";

const Download = ({
  size = 24,
  color = "#363447",
  strokeWidth = 1.5,
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M5 11L5 8C5 6.34314 6.34315 5 8 5L16 5C17.6569 5 19 6.34315 19 8L19 11M12 10L12 19M12 19L15 16M12 19L9 16"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Download;
