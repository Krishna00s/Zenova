import React from 'react';

interface ZenovaLogoIconProps {
  variant?: 'forest' | 'ivory' | 'amber';
  className?: string;
  size?: number;
}

/**
 * Zenova emblem preserving the original interlocking Z monogram geometry,
 * adapted to monochromatic forest-green (#14291F), ivory (#F5F2E9), or studio amber (#F5B700) variants.
 */
export const ZenovaLogoIcon: React.FC<ZenovaLogoIconProps> = ({
  variant = 'forest',
  className = 'w-7 h-7',
  size,
}) => {
  const style = size ? { width: `${size}px`, height: `${size}px` } : undefined;
  const circleFill =
    variant === 'ivory' ? '#F5F2E9' : variant === 'amber' ? '#F5B700' : '#14291F';
  const strokeColor =
    variant === 'ivory' ? '#D5DECD' : variant === 'amber' ? '#E2A800' : '#1F3A2C';
  const monogramFill =
    variant === 'ivory' || variant === 'amber' ? '#14291F' : '#F5F2E9';

  return (
    <svg
      viewBox="0 0 100 100"
      className={`shrink-0 ${className}`}
      style={style}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="48" fill={circleFill} />
      <circle cx="50" cy="50" r="45" stroke={strokeColor} strokeWidth="2" />
      <g fill={monogramFill}>
        <path d="M 26 26 L 74 26 L 42 58 L 56 58 L 74 40 L 74 26 Z" />
        <path d="M 74 74 L 26 74 L 58 42 L 44 42 L 26 60 L 26 74 Z" />
      </g>
    </svg>
  );
};

export default ZenovaLogoIcon;
