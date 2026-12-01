import React from 'react';

/**
 * Subtle organic water-wave divider connecting coastal sections seamlessly.
 */
export function CoastalWaveDivider({
  fill = '#e8eff7',
  accent = '#93c5fd',
  flip = false,
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -my-px w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14"
      >
        <path
          d="M0 36 Q240 6 480 34 T960 32 T1440 30 L1440 72 L0 72 Z"
          fill={accent}
          fillOpacity="0.18"
        />
        <path
          d="M0 48 Q300 22 600 46 T1200 42 T1440 46 L1440 72 L0 72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/**
 * Serene coastal sky + drifting clouds + gentle bottom waves backdrop
 * used for product page heroes (/gpos, /zenta) so the whole site shares
 * the Oruwa homepage's peaceful Sri Lankan coastal aesthetic.
 */
export function CoastalHeroBackdrop({ tone = 'blue' }) {
  const isEmerald = tone === 'emerald';

  return (
    <>
      {/* Soft Sky Horizon Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isEmerald
            ? 'linear-gradient(180deg, #cde4e3 0%, #e1efee 54%, #d6e9e7 100%)'
            : 'linear-gradient(180deg, #cfe0f4 0%, #e5eef8 54%, #d8e7f6 100%)',
        }}
      />

      {/* Soft Sun Glow + Drifting Clouds + Distant Birds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMin slice"
          className="h-full w-full opacity-80"
        >
          <defs>
            <radialGradient id={`coastalSun-${tone}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.62" />
              <stop offset="55%" stopColor={isEmerald ? '#5eead4' : '#93c5fd'} stopOpacity="0.16" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="1120" cy="130" r="145" fill={`url(#coastalSun-${tone})`} />
          <circle cx="1120" cy="130" r="34" fill="#fef3c7" opacity="0.7" />

          <g className="animate-orb-1" opacity="0.68">
            <path
              d="M120 120 C120 104 136 95 154 100 C164 84 196 84 208 100 C224 98 238 108 238 120 Z"
              fill="#ffffff"
            />
            <path
              d="M1190 105 C1190 93 1204 85 1218 89 C1228 76 1254 76 1264 89 C1278 87 1290 95 1290 105 Z"
              fill="#ffffff"
            />
          </g>

          <g stroke="#64748b" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.45">
            <path d="M360 112 Q368 104 376 112 Q384 104 392 112" />
            <path d="M402 96 Q407 91 412 96 Q417 91 422 96" />
          </g>
        </svg>
      </div>

      {/* Gentle Bottom Water Horizon Waves */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-20 w-full sm:h-28">
          <path
            d="M-60 56 Q160 32 380 56 T820 56 T1260 56 T1520 56 L1520 120 L-60 120 Z"
            fill={isEmerald ? '#5eead4' : '#93c5fd'}
            fillOpacity="0.24"
          />
          <path
            d="M-60 78 Q180 56 400 78 T840 78 T1280 78 T1560 78 L1560 120 L-60 120 Z"
            fill={isEmerald ? '#0d9488' : '#3b82f6'}
            fillOpacity="0.14"
          />
        </svg>
      </div>
    </>
  );
}
