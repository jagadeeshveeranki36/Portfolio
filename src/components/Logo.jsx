import React from 'react';

export default function Logo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Machined chamfered carbon seal */}
      <path d="M16 4H48L60 16V48L48 60H16L4 48V16L16 4Z" fill="#0C1411" />
      <path
        d="M17.2 6H46.8L58 17.2V46.8L46.8 58H17.2L6 46.8V17.2L17.2 6Z"
        stroke="var(--accent)"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      {/* Architectural 'J' */}
      <path
        d="M23 19H28.5V37.2C28.5 42.3 25.1 45.5 19.9 45.5C16.2 45.5 13.7 43.8 12.6 41L17.2 38.9C17.7 40.2 18.6 40.9 19.9 40.9C21.8 40.9 23 39.7 23 37.1V19Z"
        fill="#EDF2F0"
      />
      {/* Interlocking precision 'V' */}
      <path
        d="M32 19H37.8L43 36.7L48.2 19H53.8L45.6 45H40.1L32 19Z"
        fill="#34D399"
      />
      {/* Precision registration mark */}
      <rect x="46.5" y="10" width="4.5" height="4.5" rx="1" fill="#34D399" />
    </svg>
  );
}
