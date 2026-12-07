import React, { useId } from 'react';

export default function RoomlyLogo({ variant = 'light', className = 'h-11' }) {
  const uid = useId().replace(/:/g, '');
  const primaryColor = variant === 'light' ? '#FAF8F4' : '#43583B';
  const leafHighlight = variant === 'light' ? '#DCE8D6' : '#657F59';
  const glowColor = '#F3C969';

  return (
    <svg
      viewBox="0 0 380 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-auto select-none ${className}`}
      aria-label="Roomly Interior Design"
    >
      <defs>
        {/* Warm Light Cone Gradient under Pendant Lamp */}
        <linearGradient id={`lampGlow-${uid}`} x1="127" y1="66" x2="127" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.65" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </linearGradient>

        {/* Botanical Leaf Gradient */}
        <linearGradient id={`leafGrad-${uid}`} x1="36" y1="74" x2="66" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={leafHighlight} />
          <stop offset="100%" stopColor={primaryColor} />
        </linearGradient>
      </defs>

      {/* Pitched Architectural Roofline */}
      <path
        d="M52 84V44L104 12L164 46"
        stroke={primaryColor}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 4-Pane Window under Roof Peak */}
      <g fill={primaryColor}>
        <rect x="96" y="31" width="6.5" height="6.5" rx="0.5" />
        <rect x="105.5" y="31" width="6.5" height="6.5" rx="0.5" />
        <rect x="96" y="40.5" width="6.5" height="6.5" rx="0.5" />
        <rect x="105.5" y="40.5" width="6.5" height="6.5" rx="0.5" />
      </g>

      {/* Hanging Pendant Lamp Cord + Dome + Warm Glow Cone */}
      <line x1="133" y1="29" x2="133" y2="48" stroke={primaryColor} strokeWidth="2.2" />
      {/* Warm Light Cone */}
      <polygon points="122,63 144,63 157,102 109,102" fill={`url(#lampGlow-${uid})`} />
      {/* Dome Finial & Shade */}
      <circle cx="133" cy="49.5" r="2.6" fill={primaryColor} />
      <path d="M120 63C120 55.5 125.8 50.5 133 50.5C140.2 50.5 146 55.5 146 63H120Z" fill={primaryColor} />
      {/* Glowing Bulb */}
      <path d="M129.5 63C129.5 65.2 131.1 66.8 133 66.8C134.9 66.8 136.5 65.2 136.5 63H129.5Z" fill="#FFF6DC" />

      {/* Botanical Dual-Leaf Sprout at Base of 'R' */}
      {/* Left Larger Leaf */}
      <path
        d="M65 104C47 100 37 88 37 73C51 75 62 86 65 104Z"
        fill={`url(#leafGrad-${uid})`}
      />
      <path
        d="M64 103C55 92 47 83 39 75"
        stroke={variant === 'light' ? '#1D3B2A' : '#FAF8F4'}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Right Smaller Leaf */}
      <path
        d="M65 104C66 93 72 86 80 83C79 92 73 100 65 104Z"
        fill={primaryColor}
      />

      {/* Editorial Serif 'R' with Flowing Extended Tail */}
      <text
        x="62"
        y="102"
        fill={primaryColor}
        fontFamily="Georgia, 'Playfair Display', 'Times New Roman', serif"
        fontWeight="600"
        fontSize="64"
      >
        R
      </text>
      {/* Extended Sweeping Serif Tail under O */}
      <path
        d="M103 95C112 103 124 106 138 105C127 103 118 99 111 92"
        fill={primaryColor}
      />

      {/* Editorial Serif 'O O M L Y' Wordmark */}
      <text
        x="128"
        y="102"
        fill={primaryColor}
        fontFamily="Georgia, 'Playfair Display', 'Times New Roman', serif"
        fontWeight="500"
        fontSize="49"
        letterSpacing="2.5"
      >
        OOMLY
      </text>
    </svg>
  );
}