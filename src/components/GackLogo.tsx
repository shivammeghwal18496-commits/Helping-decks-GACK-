import React from 'react';

interface GackLogoProps {
  className?: string; // Standard React class
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export function GackLogo({ className = '', size = 'md', showText = true }: GackLogoProps) {
  let dimension = 'w-24 h-24';
  let textTitleSize = 'text-lg font-bold';
  let textSubtitleSize = 'text-xs';

  if (size === 'sm') {
    dimension = 'w-16 h-16';
    textTitleSize = 'text-sm font-bold';
    textSubtitleSize = 'text-[10px]';
  } else if (size === 'lg') {
    dimension = 'w-36 h-36';
    textTitleSize = 'text-2xl font-extrabold';
    textSubtitleSize = 'text-base';
  } else if (size === 'xl') {
    dimension = 'w-48 h-48';
    textTitleSize = 'text-3xl font-black';
    textSubtitleSize = 'text-lg';
  }

  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      {/* Crisp SVG Icon replicating the GACK Logo */}
      <svg
        className={`${dimension} transition-transform duration-300 hover:scale-105`}
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Circular Outer Guide lines */}
        <circle cx="250" cy="250" r="235" stroke="#0d47a1" strokeWidth="4" strokeDasharray="6 6" opacity="0.3" />
        <path
          d="M 60 250 A 190 190 0 0 1 440 250"
          stroke="#0d47a1"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Golden Arch */}
        <path
          d="M 152 175 A 110 110 0 0 1 348 175"
          stroke="#ff6f00"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />

        {/* Graduation Cap (Mortarboard) */}
        {/* Cap Top Diamond */}
        <path
          d="M 250 82 L 355 125 L 250 168 L 145 125 Z"
          fill="#0d47a1"
          stroke="#e0f0fe"
          strokeWidth="3"
        />
        {/* Cap Skull/Base */}
        <path
          d="M 197 147 V 172 C 197 185, 303 185, 303 172 V 147"
          fill="#0d3a82"
          stroke="#0d47a1"
          strokeWidth="2"
        />
        {/* Gold Tassel */}
        <path
          d="M 250 125 L 175 140 V 162 L 168 162"
          stroke="#ffd700"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="168" cy="165" r="5" fill="#ffd700" />
        <polygon points="163,165 173,165 168,182" fill="#ffd700" />

        {/* Academic Building columns */}
         {/* Pediment (Triangular roof structure) */}
        <polygon points="250,185 320,215 180,215" fill="#0d47a1" stroke="#ffd700" strokeWidth="1.5" />
        {/* Lintel */}
        <rect x="190" y="215" width="120" height="12" rx="2" fill="#0d47a1" />
        {/* Three Columns */}
        <rect x="202" y="233" width="12" height="42" fill="#083884" rx="1" />
        <rect x="244" y="233" width="12" height="42" fill="#083884" rx="1" />
        <rect x="286" y="233" width="12" height="42" fill="#083884" rx="1" />
        {/* Column Highlights */}
        <line x1="208" y1="233" x2="208" y2="275" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        <line x1="250" y1="233" x2="250" y2="275" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        <line x1="292" y1="233" x2="292" y2="275" stroke="#ffffff" strokeWidth="1.5" opacity="0.4" />
        {/* Base steps */}
        <rect x="180" y="280" width="140" height="8" rx="1" fill="#0d47a1" />
        <rect x="175" y="288" width="150" height="8" rx="1" fill="#0a3070" />

        {/* Silhouetted Happy Students */}
        {/* Left student (Blue) raising hands */}
        <circle cx="152" cy="214" r="16" fill="#0d47a1" />
        <path
          d="M 125 240 Q 140 215, 153 235 T 180 240 Q 170 262, 152 262 T 125 240 Z"
          fill="#0d47a1"
        />

        {/* Right student (Saffron Orange) raising hands */}
        <circle cx="348" cy="214" r="16" fill="#ff6f00" />
        <path
          d="M 320 240 Q 335 215, 348 235 T 375 240 Q 365 262, 348 262 T 320 240 Z"
          fill="#ff6f00"
        />

        {/* Large protecting hands holding the framework from below */}
        {/* Left hand vector */}
        <path
          d="M 103 260 C 103 260, 115 285, 125 315 C 135 345, 142 368, 172 388 C 202 408, 245 408, 250 408 C 215 398, 185 385, 165 365 C 145 345, 138 325, 138 310 C 138 290, 122 280, 112 270 Q 106 264, 103 260 Z"
          fill="#0D3B80"
        />
        <path
          d="M 98 274 C 105 282, 116 304, 128 328 C 140 352, 155 372, 180 395 C 205 418, 230 422, 238 422 C 212 418, 182 405, 155 380 C 128 355, 115 325, 108 300 C 105 288, 101 282, 98 274 Z"
          fill="#0a2e64"
        />
        {/* Right hand vector */}
        <path
          d="M 397 260 C 397 260, 385 285, 375 315 C 365 345, 358 368, 328 388 C 298 408, 255 408, 250 408 C 285 398, 315 385, 335 365 C 355 345, 362 325, 362 310 C 362 290, 378 280, 388 270 Q 394 264, 397 260 Z"
          fill="#0D3B80"
        />
         <path
          d="M 402 274 C 395 282, 384 304, 372 328 C 360 352, 345 372, 320 395 C 295 418, 270 422, 262 422 C 288 418, 318 405, 345 380 C 372 355, 385 325, 392 300 C 395 288, 399 282, 402 274 Z"
          fill="#0a2e64"
        />
      </svg>

      {/* Typography from the logo */}
      {showText && (
        <div className="mt-4 flex flex-col items-center select-none">
          <span className="font-sans font-bold tracking-widest text-[#0D3B80] text-xs uppercase leading-none">
            HELPING DESKS
          </span>
          <div className="flex items-center justify-center mt-1 font-sans text-4xl font-extrabold tracking-tight leading-none">
            <span className="text-[#0D3B80]">G</span>
            <span className="text-[#ff6f00]">ACK</span>
          </div>
          <span className="text-[#0D3B80] text-sm mt-1.5 font-sans font-semibold tracking-wide">
            — टीम निखिल सिंह —
          </span>
        </div>
      )}
    </div>
  );
}
