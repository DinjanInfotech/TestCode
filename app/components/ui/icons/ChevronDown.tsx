"use client";

import React from "react";

type ChevronDownProps = {
  size?: number;
  color?: string;
  className?: string;
};

const ChevronDown: React.FC<ChevronDownProps> = ({
  size = 24,
  color = "#C8C8D0",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M16 11L12 15L8 11"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ChevronDown;
