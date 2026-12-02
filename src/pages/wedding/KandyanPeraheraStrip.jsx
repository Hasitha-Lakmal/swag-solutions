import React from 'react';

/* ── Floating Classical Kandyan Lotus Rosette (නෙළුම් මල) ── */
function KandyanLotusMedallion({ x, y, r = 10 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="perahera-lotus-spin">
        <circle cx="0" cy="0" r={r} fill="#7c1d20" stroke="#f3d27a" strokeWidth="1.2" />
        <circle cx="0" cy="0" r={r - 2} fill="none" stroke="#fef3c7" strokeWidth="0.6" strokeOpacity="0.7" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${-(r - 2.5)} Q2.2 ${-(r * 0.45)} 0 -1.2 Q-2.2 ${-(r * 0.45)} 0 ${-(r - 2.5)} Z`}
            fill={i % 2 === 0 ? '#fff9eb' : '#f3d27a'}
            transform={`rotate(${i * 45})`}
          />
        ))}
        <circle cx="0" cy="0" r="2.2" fill="#c59b38" stroke="#5c1a1b" strokeWidth="0.6" />
      </g>
    </g>
  );
}

/* ── Walking Traditional Attendant (Sarong + Animated Legs) ── */
function WalkingLegs({ x, delay = '0s', skin = '#d99868' }) {
  return (
    <g>
      {/* Back leg */}
      <g className="p-leg-a" style={{ transformOrigin: `${x}px 70px`, animationDelay: delay }}>
        <path d={`M${x - 1} 68 L${x - 5} 84`} stroke={skin} strokeWidth="3.6" strokeLinecap="round" />
        <path d={`M${x - 5} 84 L${x - 2} 84.5`} stroke={skin} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Front leg */}
      <g className="p-leg-b" style={{ transformOrigin: `${x}px 70px`, animationDelay: delay }}>
        <path d={`M${x + 1} 68 L${x + 5} 84`} stroke={skin} strokeWidth="3.8" strokeLinecap="round" />
        <path d={`M${x + 5} 84 L${x + 9} 84.5`} stroke={skin} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* ── 1. Sesatha Ceremonial Fan Bearer (හඳ / ඉර සේසත) ── */
function SesathaBearer({ x, type = 'moon' }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="p-walk-bob">
        <WalkingLegs x={12} />
        {/* White Traditional Sarong */}
        <path d="M7 60 H18 L20 78 H6 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
        <rect x="7" y="59" width="11" height="2.6" rx="1" fill="#8b1e24" />
        {/* Torso */}
        <path d="M8 46 C8 43 16 43 16 46 L17 60 H7 Z" fill="#d99868" />
        {/* Head & Hair */}
        <circle cx="12.5" cy="39" r="5" fill="#d99868" />
        <path d="M7.5 39 C7.5 34 15 33 16.5 36.5 C13.5 36.5 10.5 37 7.5 39 Z" fill="#22100a" />
        <circle cx="15" cy="38.5" r="0.8" fill="#22100a" />
        {/* Holding Arm */}
        <path d="M13 48 L22 50" stroke="#d99868" strokeWidth="3" strokeLinecap="round" />

        {/* Tall Golden Sesatha Pole & Fan (gently swaying) */}
        <g className="p-sesatha-sway" style={{ transformOrigin: '22px 58px' }}>
          <line x1="22" y1="74" x2="22" y2="27" stroke="#e6c473" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M22 10 L20 15 L24 15 Z" fill="#fef08a" />
          <circle cx="22" cy="24" r="10.5" fill="#c59b38" stroke="#fef08a" strokeWidth="1.3" />
          <circle cx="22" cy="24" r="8" fill={type === 'moon' ? '#7c1d20' : '#f5b83d'} stroke="#fef08a" strokeWidth="0.7" />
          {type === 'moon' ? (
            <path
              d="M24 19 C19.5 19.5 17.5 23 18.5 26.5 C19.5 29 23 29.8 25.5 28.5 C22.5 28.2 21 26 21.3 23.2 C21.5 21 22.8 19.8 24 19 Z"
              fill="#fef08a"
            />
          ) : (
            <g>
              <circle cx="22" cy="24" r="4.3" fill="#fef08a" stroke="#7c1d20" strokeWidth="0.6" />
              <circle cx="20.7" cy="23.4" r="0.65" fill="#5c1a1b" />
              <circle cx="23.3" cy="23.4" r="0.65" fill="#5c1a1b" />
              <path d="M20.6 25.4 Q22 26.7 23.4 25.4" fill="none" stroke="#5c1a1b" strokeWidth="0.7" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

/* ── 2. Royal Golden Kandyan Palanquin (රන් දෝලාව) + Bearers + Seated Bride ── */
function GoldenPalanquin({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="p-walk-bob-alt">
        {/* Rear Bearer */}
        <g>
          <WalkingLegs x={12} delay="0.1s" />
          <path d="M7 60 H18 L19.5 77 H6 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
          <path d="M8 46 C8 43 16 43 16 46 L17 60 H7 Z" fill="#d99868" />
          <circle cx="12.5" cy="39" r="4.8" fill="#d99868" />
          <path d="M7.7 39 C7.7 34 15 33 16.5 36.5 C13.5 36.5 10.5 37 7.7 39 Z" fill="#22100a" />
          <circle cx="14.8" cy="38.5" r="0.8" fill="#22100a" />
        </g>

        {/* Front Bearer */}
        <g transform="translate(76 0)">
          <WalkingLegs x={12} delay="0.3s" />
          <path d="M7 60 H18 L19.5 77 H6 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
          <path d="M8 46 C8 43 16 43 16 46 L17 60 H7 Z" fill="#d99868" />
          <circle cx="12.5" cy="39" r="4.8" fill="#d99868" />
          <path d="M7.7 39 C7.7 34 15 33 16.5 36.5 C13.5 36.5 10.5 37 7.7 39 Z" fill="#22100a" />
          <circle cx="14.8" cy="38.5" r="0.8" fill="#22100a" />
        </g>

        {/* Long Golden Carrying Pole */}
        <line x1="6" y1="45" x2="94" y2="45" stroke="#e6c473" strokeWidth="3.2" strokeLinecap="round" />

        {/* Ornate Arched Golden Palanquin (Dolawa) */}
        <g>
          {/* Dome Roof & Spire */}
          <path
            d="M25 40 Q50 18 75 40 Z"
            fill="#dfb758"
            stroke="#fef08a"
            strokeWidth="1.2"
          />
          <path d="M50 19 L47.5 26 L52.5 26 Z" fill="#fef08a" />
          {/* Crimson Silk Interior Curtains */}
          <rect x="29" y="40" width="42" height="23" fill="#4f0f13" stroke="#e6c473" strokeWidth="1" />
          <path d="M29 40 Q38 44 35 60 L29 63 Z" fill="#9f1239" />
          <path d="M71 40 Q62 44 65 60 L71 63 Z" fill="#9f1239" />

          {/* Seated Royal Kandyan Bride inside Dolawa */}
          <g>
            <path d="M41 62 C41 54 45 50 51 50 C57 50 61 56 63 62 Z" fill="#b91c1c" stroke="#fef08a" strokeWidth="0.9" />
            <circle cx="49" cy="46.5" r="4.2" fill="#e2a878" />
            <circle cx="44.5" cy="46.5" r="2.2" fill="#22100a" />
            <circle cx="44.5" cy="45.5" r="0.8" fill="#fffdf7" />
            <path d="M45 45 Q49 41.5 53 45" fill="none" stroke="#fef08a" strokeWidth="1" />
            <circle cx="51" cy="46.2" r="0.75" fill="#22100a" />
          </g>

          {/* Golden Platform Base */}
          <rect x="26" y="62" width="48" height="5" rx="2" fill="#e6c473" stroke="#7c1d20" strokeWidth="0.8" />
          <line x1="30" y1="40" x2="30" y2="62" stroke="#f3d27a" strokeWidth="2.2" />
          <line x1="70" y1="40" x2="70" y2="62" stroke="#f3d27a" strokeWidth="2.2" />
        </g>
      </g>
    </g>
  );
}

/* ── 3. Lively Dancing Kandyan Ves Dancer (වෙස් නැට්ටුවා) ── */
function VesDancer({ x, delay = '0s' }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="p-ves-hop" style={{ animationDelay: delay }}>
        {/* Rhythmic Dancing Legs */}
        <g className="p-leg-a" style={{ transformOrigin: '16px 68px', animationDelay: delay }}>
          <path d="M13 68 L8 83 L12 84" fill="none" stroke="#d99868" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g className="p-leg-b" style={{ transformOrigin: '16px 68px', animationDelay: delay }}>
          <path d="M19 68 L24 83 L28 84" fill="none" stroke="#d99868" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Flared White Pleated Ves Wrap (Uludaya) + Red & Gold Front Panel */}
        <path d="M7 59 H25 L28 76 Q16 79 4 76 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.9" />
        <path d="M13 59 H19 L21 75 H11 Z" fill="#9f1239" stroke="#fef08a" strokeWidth="0.8" />
        <rect x="8" y="57.5" width="16" height="3" rx="1" fill="#e6c473" />

        {/* Torso + Ornate Beaded Chestplate (Avulhara) */}
        <path d="M10 45 H22 L23 58 H9 Z" fill="#d99868" />
        <path d="M10 46 L16 56 L22 46" fill="none" stroke="#fef3c7" strokeWidth="2" strokeDasharray="1.5 1.5" />
        <path d="M12 46 L16 53 L20 46" fill="none" stroke="#c59b38" strokeWidth="1.2" />

        {/* Animated Raised Dancing Arms */}
        <g className="p-ves-arms" style={{ transformOrigin: '16px 47px', animationDelay: delay }}>
          <path d="M10 48 L3 43 L4 34" fill="none" stroke="#d99868" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 48 L29 43 L28 34" fill="none" stroke="#d99868" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Silver Bangles */}
          <circle cx="4" cy="38" r="1.4" fill="#fef3c7" />
          <circle cx="28" cy="38" r="1.4" fill="#fef3c7" />
        </g>

        {/* Head */}
        <circle cx="16" cy="39.5" r="4.8" fill="#d99868" />
        <circle cx="14.5" cy="39" r="0.75" fill="#22100a" />
        <circle cx="17.8" cy="39" r="0.75" fill="#22100a" />

        {/* Iconic Silver & Gold Conical Kandyan Ves Headdress (වෙස් තට්ටුව) */}
        <path
          d="M9 37 Q16 32 23 37 L21 31 L16 22 L11 31 Z"
          fill="#f1f5f9"
          stroke="#dfb758"
          strokeWidth="1.1"
        />
        <path d="M9 36.5 Q16 33.5 23 36.5" fill="none" stroke="#9f1239" strokeWidth="1.4" />
        <circle cx="16" cy="22" r="1.5" fill="#fef08a" />
      </g>
    </g>
  );
}

/* ── 4. Grand Royal Tusker (මංගල ඇතා) + Nilame Groom + Attendant ── */
function RoyalTuskerWithNilame({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="p-tusker-bob">
        {/* Elephant Tail */}
        <path d="M12 52 Q5 59 7 68" fill="none" stroke="#c59b38" strokeWidth="2.2" strokeLinecap="round" />

        {/* Back Pair of Legs (Stride A) */}
        <g>
          <rect x="17" y="61" width="9" height="23" rx="3.5" fill="#221d20" stroke="#c59b38" strokeWidth="0.9" className="p-ele-leg-a" />
          <rect x="52" y="61" width="9" height="23" rx="3.5" fill="#221d20" stroke="#c59b38" strokeWidth="0.9" className="p-ele-leg-a" />
        </g>

        {/* Front Pair of Legs (Stride B) */}
        <g>
          <rect x="25" y="62" width="9.5" height="23" rx="3.8" fill="#2e272b" stroke="#e6c473" strokeWidth="1" className="p-ele-leg-b" />
          <rect x="61" y="62" width="9.5" height="23" rx="3.8" fill="#2e272b" stroke="#e6c473" strokeWidth="1" className="p-ele-leg-b" />
        </g>

        {/* Majestic Black Sri Lankan Tusker Body & Head (with Warm Gold Rim Outline) */}
        <path
          d="M12 54 C12 36 26 30 46 30 C60 30 68 32 76 35 C84 38 87 45 86 55 C84 63 76 66 67 66 H24 C16 66 12 61 12 54 Z"
          fill="#272125"
          stroke="#dfb758"
          strokeWidth="1.2"
        />

        {/* Gracefully Curved Swinging Trunk */}
        <g className="p-trunk-sway" style={{ transformOrigin: '82px 48px' }}>
          <path
            d="M82 47 C90 50 93 62 90 73 C89 77 85 78 83.5 75.5 C82.5 73.8 85 72 86.2 73"
            fill="none"
            stroke="#272125"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            d="M82 47 C90 50 93 62 90 73"
            fill="none"
            stroke="#dfb758"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>

        {/* Bright Curved Ivory Tusks */}
        <path d="M77 56 Q88 59 96 53" fill="none" stroke="#fffdf7" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M75 58 Q85 62 92 58" fill="none" stroke="#f5e6c8" strokeWidth="2.3" strokeLinecap="round" />

        {/* Ornate Crimson & Gold Embroidered Saddle Blanket (ඇත් ඇඳුම) */}
        <path
          d="M20 34 Q44 27 62 34 L60 61 Q52 65 45 61 Q38 65 31 61 Q25 65 20 61 Z"
          fill="#a31c24"
          stroke="#fef08a"
          strokeWidth="1.5"
        />
        <rect x="24" y="37" width="32" height="20" rx="2" fill="#c92a2a" stroke="#f3d27a" strokeWidth="1" strokeDasharray="3 2" />
        {[29, 36, 43, 50].map((dx) => (
          <g key={dx} fill="#fef08a">
            <circle cx={dx} cy="42" r="1.2" />
            <circle cx={dx} cy="48" r="1.2" />
            <circle cx={dx} cy="54" r="1.2" />
          </g>
        ))}
        <path d="M60 44 Q70 55 81 51" fill="none" stroke="#fef08a" strokeWidth="2.2" strokeDasharray="2.5 2.5" />

        {/* Traditional Crimson & Gold Dotted Forehead Cloth (නෙට්ටි මාලය) */}
        <path
          d="M66 34 C76 32 85 37 87 47 L78 52 C74 44 70 40 66 34 Z"
          fill="#b91c1c"
          stroke="#fef08a"
          strokeWidth="1.2"
        />
        <circle cx="74" cy="39" r="1.2" fill="#fef08a" />
        <circle cx="80" cy="42" r="1.2" fill="#fef08a" />
        <circle cx="77" cy="46" r="1.2" fill="#fef08a" />
        <ellipse cx="66" cy="45" rx="6" ry="8" fill="#1e191c" stroke="#f3d27a" strokeWidth="1.1" />
        <path d="M68 48 L70 56 L66 56 Z" fill="#fef08a" />
        <circle cx="76.5" cy="47.5" r="1.5" fill="#fffdf7" />
        <circle cx="77" cy="47.5" r="0.8" fill="#111" />

        {/* ── ROYAL KANDYAN NILAME GROOM SEATED ON THE TUSKER ── */}
        <g transform="translate(30 -1)">
          <path d="M12 31 C11 22 14 17 20 17 C26 17 29 22 28 31 L34 36 H10 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="1" />
          <path d="M12 26 Q20 29 28 26 L28 30 Q20 33 12 30 Z" fill="#9f1239" stroke="#f3d27a" strokeWidth="0.7" />
          <path d="M24 22 L33 27" stroke="#fffdf7" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="34" cy="27.5" r="1.8" fill="#d99868" />
          <circle cx="20" cy="12" r="5" fill="#d99868" />
          <circle cx="22.5" cy="11.5" r="0.8" fill="#22100a" />
          <path d="M13 10 L16 4 L20 2 L24 4 L27 10 Q20 12 13 10 Z" fill="#2b1810" stroke="#fef08a" strokeWidth="1.1" />
          <circle cx="20" cy="2" r="1.4" fill="#fef08a" />
        </g>

        {/* Small White-Clad Mahout Attendant Walking Beside the Tusker */}
        <g transform="translate(40 16) scale(0.8)">
          <WalkingLegs x={12} delay="0.2s" />
          <path d="M7 60 H17 L18 76 H6 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
          <rect x="7" y="59" width="10" height="2.5" fill="#9f1239" />
          <path d="M8 47 H16 L17 60 H7 Z" fill="#fffdf7" />
          <circle cx="12" cy="41" r="4.5" fill="#d99868" />
          <path d="M7.5 39 Q12 35 16.5 39" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
        </g>
      </g>
    </g>
  );
}

/* ── 5. Horanewa Ceremonial Horn Blower (හොරණෑ වාදකයා) ── */
function HoranewaPlayer({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="p-walk-bob">
        <WalkingLegs x={12} delay="0.15s" />
        <path d="M7 60 H18 L20 78 H6 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
        <rect x="7" y="59" width="11" height="3" rx="1" fill="#9f1239" />
        <path d="M8 46 C8 43 16 43 16 46 L17 60 H7 Z" fill="#d99868" />
        <circle cx="12.5" cy="39.5" r="4.8" fill="#d99868" />
        <path d="M7.5 38.5 Q12.5 33 17 37.5" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
        <circle cx="15.2" cy="39" r="0.8" fill="#22100a" />
        <path d="M13 48 L22 44" stroke="#d99868" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="17,41 31,34 32,39 17,42.5" fill="#e6c473" stroke="#fef08a" strokeWidth="0.8" />
        <circle cx="35" cy="32" r="1.4" fill="#fef08a" className="p-note-pulse" />
      </g>
    </g>
  );
}

/* ── 6. Geta Bera Traditional Drummer (ගැට බෙර වාදකයා) ── */
function GetaBeraDrummer({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="p-ves-hop" style={{ animationDelay: '0.25s' }}>
        <WalkingLegs x={15} delay="0.25s" />
        <path d="M9 60 H21 L24 78 H6 Z" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.8" />
        <path d="M10 46 H20 L21 60 H9 Z" fill="#d99868" />
        <path d="M10 47 L21 59" stroke="#9f1239" strokeWidth="3.2" />
        <circle cx="15" cy="39.5" r="4.9" fill="#d99868" />
        <path d="M10 38 Q15 33 20 38" fill="#fffdf7" stroke="#c59b38" strokeWidth="0.9" />
        <circle cx="17.5" cy="39" r="0.8" fill="#22100a" />

        <g className="p-drum-beat" style={{ transformOrigin: '16px 58px' }}>
          <ellipse cx="16" cy="58" rx="11" ry="5" fill="#8c4a1c" stroke="#f3d27a" strokeWidth="1.1" />
          <ellipse cx="6.5" cy="58" rx="2.4" ry="4.4" fill="#fef3c7" stroke="#c59b38" strokeWidth="0.8" />
          <ellipse cx="25.5" cy="58" rx="2.4" ry="4.4" fill="#fef3c7" stroke="#c59b38" strokeWidth="0.8" />
          <path d="M9 54 L23 62 M9 62 L23 54" stroke="#f3d27a" strokeWidth="0.6" strokeOpacity="0.8" />
        </g>

        <path d="M11 49 L6 56" stroke="#d99868" strokeWidth="2.8" strokeLinecap="round" className="p-drum-hand-l" />
        <path d="M20 49 L25 56" stroke="#d99868" strokeWidth="2.8" strokeLinecap="round" className="p-drum-hand-r" />
      </g>
    </g>
  );
}

/**
 * Complete Single Cycle of the Animated Sri Lankan Kandyan Wedding Perahera Troupe:
 * Moon Sesatha → Golden Dolawa Palanquin → 2 Ves Dancers → Sun Sesatha →
 * Royal Black Tusker with Nilame Groom → Horanewa → Geta Bera → Lead Ves Dancer
 * beneath floating Kandyan Lotus Medallions!
 */
function PeraheraTroupeSVG({ heightClass }) {
  return (
    <svg
      viewBox="0 0 470 92"
      className={`block shrink-0 select-none overflow-visible ${heightClass} w-auto max-w-none`}
      aria-hidden="true"
    >
      {/* Floating Classical Kandyan Lotus Medallions */}
      <KandyanLotusMedallion x={92} y={13} r={9} />
      <KandyanLotusMedallion x={170} y={13} r={9} />
      <KandyanLotusMedallion x={386} y={13} r={9} />

      {/* Complete Procession Order (Left to Right, all facing RIGHT) */}
      <SesathaBearer x={4} type="moon" />
      <GoldenPalanquin x={38} />
      <VesDancer x={136} delay="0s" />
      <VesDancer x={168} delay="0.28s" />
      <SesathaBearer x={200} type="sun" />
      <RoyalTuskerWithNilame x={232} />
      <HoranewaPlayer x={338} />
      <GetaBeraDrummer x={378} />
      <VesDancer x={416} delay="0.14s" />
    </svg>
  );
}

/**
 * Seamless Animated SVG Kandyan Perahera Procession Band.
 * Frameless with soft CSS edge fades so it floats naturally over any backdrop.
 */
export default function KandyanPeraheraStrip({ variant = 'dark', className = '' }) {
  const isParchment = variant === 'parchment';
  const heightClass = isParchment ? 'h-[56px] sm:h-[66px]' : 'h-[54px] sm:h-[62px]';

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-1 ${className}`}
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 11%, black 89%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 11%, black 89%, transparent 100%)',
      }}
    >
      {/* Seamless Left-to-Right Marching Track */}
      <div className="kandyan-troupe-marquee flex w-max items-end">
        {[0, 1, 2].map((dup) => (
          <div key={dup} className="flex shrink-0 items-end pr-6">
            <PeraheraTroupeSVG heightClass={heightClass} />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes kandyanTroupeMarch {
          from { transform: translateX(-33.3333%); }
          to { transform: translateX(0%); }
        }
        @keyframes pWalkBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-1.8px); }
        }
        @keyframes pVesHop {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3.2px); }
        }
        @keyframes pTuskerBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-1.5px); }
        }
        @keyframes pLegA {
          0%, 100% { transform: rotate(-12deg); }
          50% { transform: rotate(12deg); }
        }
        @keyframes pLegB {
          0%, 100% { transform: rotate(12deg); }
          50% { transform: rotate(-12deg); }
        }
        @keyframes pEleLegA {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
        @keyframes pEleLegB {
          0%, 100% { transform: rotate(6deg); }
          50% { transform: rotate(-6deg); }
        }
        @keyframes pVesArms {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }
        @keyframes pSesathaSway {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes pTrunkSway {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes pDrumBeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes pLotusFloat {
          0%, 100% { transform: translateY(0px); opacity: 0.85; }
          50% { transform: translateY(-2.5px); opacity: 1; }
        }
        .kandyan-troupe-marquee {
          animation: kandyanTroupeMarch 24s linear infinite;
          will-change: transform;
        }
        .p-walk-bob {
          animation: pWalkBob 0.72s ease-in-out infinite;
        }
        .p-walk-bob-alt {
          animation: pWalkBob 0.72s ease-in-out 0.18s infinite;
        }
        .p-ves-hop {
          animation: pVesHop 0.65s ease-in-out infinite;
        }
        .p-tusker-bob {
          animation: pTuskerBob 0.9s ease-in-out infinite;
        }
        .p-leg-a {
          animation: pLegA 0.72s ease-in-out infinite;
        }
        .p-leg-b {
          animation: pLegB 0.72s ease-in-out infinite;
        }
        .p-ele-leg-a {
          transform-box: fill-box;
          transform-origin: 50% 8%;
          animation: pEleLegA 0.9s ease-in-out infinite;
        }
        .p-ele-leg-b {
          transform-box: fill-box;
          transform-origin: 50% 8%;
          animation: pEleLegB 0.9s ease-in-out infinite;
        }
        .p-ves-arms {
          animation: pVesArms 0.65s ease-in-out infinite;
        }
        .p-sesatha-sway {
          animation: pSesathaSway 1.6s ease-in-out infinite;
        }
        .p-trunk-sway {
          animation: pTrunkSway 1.5s ease-in-out infinite;
        }
        .p-drum-beat {
          animation: pDrumBeat 0.42s ease-in-out infinite;
        }
        .p-drum-hand-l {
          transform-box: fill-box;
          transform-origin: 100% 0%;
          animation: pVesArms 0.42s ease-in-out infinite;
        }
        .p-drum-hand-r {
          transform-box: fill-box;
          transform-origin: 0% 0%;
          animation: pVesArms 0.42s ease-in-out 0.2s infinite;
        }
        .p-note-pulse {
          animation: pLotusFloat 1.2s ease-in-out infinite;
        }
        .perahera-lotus-spin {
          animation: pLotusFloat 2.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
