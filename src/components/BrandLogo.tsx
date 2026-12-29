import React, { useState } from 'react';
import { BRAND_LOGO_DATA_URI } from '../assets/brandLogo';

export const BRAND_LOGO_URL = `${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}assets/eye-on-ci-logo.png`;

interface BrandLogoProps {
  alt?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  alt = 'EYE-on-CI Logo',
  className = 'h-9 w-9 object-contain',
}) => {
  const [stage, setStage] = useState<'file' | 'data' | 'svg'>('file');
  const resolvedClassName = className.includes('object-')
    ? className
    : `object-contain ${className}`;

  if (stage === 'svg') {
    return (
      <svg
        viewBox="0 0 120 120"
        role="img"
        aria-label={alt}
        className={resolvedClassName}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Dynamic fluid spiral & two dancers in weight-sharing contact */}
        <circle cx="48" cy="24" r="8" fill="#3B6978" />
        <circle cx="76" cy="30" r="7.5" fill="#D8A458" />
        <path
          d="M28 62C30 40 48 32 64 42C76 50 74 68 58 78C44 86 28 80 24 68"
          stroke="#3B6978"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M92 54C88 38 70 36 58 48C46 60 52 78 70 84C84 88 96 78 96 64"
          stroke="#D8A458"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <text
          x="60"
          y="110"
          textAnchor="middle"
          fill="#264653"
          fontFamily="Rubik, sans-serif"
          fontWeight="800"
          fontSize="24"
        >
          c-i
        </text>
      </svg>
    );
  }

  const src = stage === 'file' ? BRAND_LOGO_URL : BRAND_LOGO_DATA_URI;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setStage((prev) => (prev === 'file' ? 'data' : 'svg'))}
      className={resolvedClassName}
    />
  );
};

/**
 * Small emblem icon representing the 4-Axis Presence Compass Map ("לוגו קטן של מפת 4 הצירים")
 */
export const MiniAxesMapLogo: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4 shrink-0',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer 4-axis diamond */}
    <polygon
      points="12,2.2 21.8,12 12,21.8 2.2,12"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.1"
    />
    {/* Inner Flow balance ring */}
    <polygon
      points="12,6.4 17.6,12 12,17.6 6.4,12"
      stroke="#0F766E"
      strokeWidth="1.3"
      strokeDasharray="2 1.5"
      fill="#10B981"
      fillOpacity="0.18"
    />
    {/* 4 Axis spokes from center */}
    <line x1="12" y1="12" x2="12" y2="2.2" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
    <line x1="12" y1="12" x2="21.8" y2="12" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
    <line x1="12" y1="12" x2="12" y2="21.8" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
    <line x1="12" y1="12" x2="2.2" y2="12" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
    {/* 4 Vertex dots */}
    <circle cx="12" cy="2.2" r="1.6" fill="#2A82C5" />
    <circle cx="21.8" cy="12" r="1.6" fill="#0F766E" />
    <circle cx="12" cy="21.8" r="1.6" fill="#F36523" />
    <circle cx="2.2" cy="12" r="1.6" fill="#7C3AED" />
  </svg>
);
