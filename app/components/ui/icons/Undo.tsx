import React from 'react'

interface UndoProps {
  size?: number
  color?: string
  strokeWidth?: number
  className?: string
}

const Undo: React.FC<UndoProps> = ({
  size = 24,
  color = '#292556',
  strokeWidth = 1.5,
  className = '',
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
        d="M4 7.00034L7.00034 4M4 7.00034L7.00034 10M4 7.00034H13.5002C17.0899 7.00034 20 9.91042 20 13.5002C20 17.0899 17.0899 20 13.5002 20H10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Undo
