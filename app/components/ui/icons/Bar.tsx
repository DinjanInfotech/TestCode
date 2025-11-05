"use client";

import React from "react";

type BarProps = {
  size?: number;
  color?: string;
  className?: string;
};

const Bar: React.FC<BarProps> = ({
  size = 36,
  color = "#363447",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 18H26M10 24H26M10 12H26"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Bar;
