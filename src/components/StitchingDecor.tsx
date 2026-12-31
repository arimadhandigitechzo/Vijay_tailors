import React from 'react';

/**
 * Animated SVG needle and golden thread divider for luxury tailoring sections.
 */
export const GoldenStitchDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative flex items-center justify-center py-4 ${className}`}>
    <svg className="w-full max-w-2xl h-8 overflow-visible" viewBox="0 0 600 32" fill="none">
      <path
        d="M10 16 Q 150 4, 300 16 T 590 16"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="animate-stitch-line opacity-70"
      />
      <g className="animate-needle" transform="translate(292, 6)">
        <path
          d="M0 14 L18 2 L20 4 L2 16 Z"
          fill="#E8CC6E"
          stroke="#D4AF37"
          strokeWidth="0.6"
        />
        <circle cx="17" cy="4" r="1.1" fill="#0B0B0D" />
      </g>
    </svg>
  </div>
);

/**
 * Subtle corner stitch ornament for luxury cards.
 */
export const CornerStitch: React.FC = () => (
  <>
    <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t border-l border-[#D4AF37]/40 rounded-tl-sm" />
    <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t border-r border-[#D4AF37]/40 rounded-tr-sm" />
    <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#D4AF37]/40 rounded-bl-sm" />
    <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#D4AF37]/40 rounded-br-sm" />
  </>
);
