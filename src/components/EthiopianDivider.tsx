import React from 'react';

export function EthiopianDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-4 ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A96E]/35 to-[#C9A96E]/60" />
      <svg
        width="26"
        height="14"
        viewBox="0 0 26 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 1L19 7L13 13L7 7L13 1Z"
          stroke="#C9A96E"
          strokeWidth="1"
        />
        <path
          d="M4 4L7 7L4 10"
          stroke="#C9A96E"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        <path
          d="M22 4L19 7L22 10"
          stroke="#C9A96E"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C9A96E]/35 to-[#C9A96E]/60" />
    </div>
  );
}
