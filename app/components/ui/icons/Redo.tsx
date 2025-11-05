import React from 'react'

interface RedoProps {
  size?: number
  color?: string
  strokeWidth?: number
  className?: string
}

const Redo: React.FC<RedoProps> = ({
  size = 24,
  color = '#E5E5E5',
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
        d="M20 7.00034L16.9997 4M20 7.00034L16.9997 10M20 7.00034H10.4998C6.91007 7.00034 4 9.91042 4 13.5002C4 17.0899 6.91007 20 10.4998 20H14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Redo
