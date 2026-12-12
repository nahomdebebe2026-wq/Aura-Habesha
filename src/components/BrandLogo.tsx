import React from 'react';

interface BrandLogoProps {
  showAmharic?: boolean;
  compact?: boolean;
}

export function BrandLogo({ showAmharic = false, compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural diamond frame inspired by Ethiopian Tibeb weave */}
        <path
          d="M20 2L38 20L20 38L2 20L20 2Z"
          stroke="#C9A96E"
          strokeWidth="1.25"
        />
        <path
          d="M20 7.5L32.5 20L20 32.5L7.5 20L20 7.5Z"
          stroke="#C9A96E"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {/* Minimalist intersecting A-frame crest */}
        <path
          d="M14.5 26L20 12.5L25.5 26"
          stroke="#F8F6F2"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        <path
          d="M16.5 21.5H23.5"
          stroke="#C9A96E"
          strokeWidth="1.35"
        />
        <circle cx="20" cy="7.5" r="1.1" fill="#C9A96E" />
        <circle cx="20" cy="32.5" r="1.1" fill="#C9A96E" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F8F6F2] whitespace-nowrap">
          AURA HABESHA
        </span>
        {showAmharic && (
          <span className="mt-1 text-[11px] tracking-[0.08em] text-[#C9A96E] whitespace-nowrap">
            አውራ ሀበሻ
          </span>
        )}
      </span>
    </span>
  );
}
