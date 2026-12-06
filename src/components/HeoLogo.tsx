import React from 'react';

interface HeoLogoProps {
  size?: number;
  className?: string;
}

export const HeoLogo: React.FC<HeoLogoProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Heo Chăm Chỉ Logo"
    >
      <defs>
        <linearGradient id="heoBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8A70" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      {/* Rounded App Badge */}
      <rect width="64" height="64" rx="18" fill="url(#heoBg)" />

      {/* Cute Ears */}
      <path d="M16 24C12 16 17 11 24 16L22 25Z" fill="#FFD1DC" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
      <path d="M48 24C52 16 47 11 40 16L42 25Z" fill="#FFD1DC" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />

      {/* Piggy Face */}
      <ellipse cx="32" cy="35" rx="20" ry="18" fill="#FFE4EC" stroke="#BE185D" strokeWidth="2.2" />

      {/* Rosy Cheeks */}
      <ellipse cx="18.5" cy="38" rx="3.5" ry="2.2" fill="#FDA4AF" opacity="0.85" />
      <ellipse cx="45.5" cy="38" rx="3.5" ry="2.2" fill="#FDA4AF" opacity="0.85" />

      {/* Study Glasses */}
      <circle cx="24" cy="31" r="5" fill="#FFFFFF" fillOpacity="0.5" stroke="#1E293B" strokeWidth="1.8" />
      <circle cx="40" cy="31" r="5" fill="#FFFFFF" fillOpacity="0.5" stroke="#1E293B" strokeWidth="1.8" />
      <path d="M29 31H35" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />

      {/* Eyes */}
      <circle cx="24" cy="31" r="2.1" fill="#1E293B" />
      <circle cx="40" cy="31" r="2.1" fill="#1E293B" />
      <circle cx="24.8" cy="30.2" r="0.7" fill="#FFFFFF" />
      <circle cx="40.8" cy="30.2" r="0.7" fill="#FFFFFF" />

      {/* Snout */}
      <ellipse cx="32" cy="40" rx="7.5" ry="5.2" fill="#F9A8D4" stroke="#BE185D" strokeWidth="1.8" />
      <circle cx="29.5" cy="40" r="1.3" fill="#9D174D" />
      <circle cx="34.5" cy="40" r="1.3" fill="#9D174D" />

      {/* Little Sparkle Star */}
      <path
        d="M52 10L53.2 13.3L56.5 14.5L53.2 15.7L52 19L50.8 15.7L47.5 14.5L50.8 13.3L52 10Z"
        fill="#FEF08A"
      />
    </svg>
  );
};
