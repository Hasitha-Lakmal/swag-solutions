import React from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Animated Traditional Sri Lankan Kandyan Bride & Groom holding a glowing
 * "බුලත් අත" (Betel Leaf Sheaf), framed by animated "ඉර හඳ" (Sun & Moon) above.
 */
export default function BulathAthaCoupleScene({ accepted = false, onAccept }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center select-none">
      <button
        type="button"
        onClick={onAccept}
        aria-label="බුලත් අත පිළිගන්න"
        className="group relative w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
      >
        <svg
          viewBox="0 0 340 272"
          className="mx-auto block h-auto w-full overflow-visible"
          role="img"
          aria-hidden="true"
        >
          <defs>
            {/* Warm Temple Aura behind Couple */}
            <radialGradient id="coupleAura" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="#f7dfa0" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#c59b38" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#c59b38" stopOpacity="0" />
            </radialGradient>

            {/* Sun & Moon Celestial Glows (Tuned for Warm Antique Parchment) */}
            <radialGradient id="iraGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="58%" stopColor="#d97706" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="handaGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#dfb758" stopOpacity="0.42" />
              <stop offset="60%" stopColor="#c59b38" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#c59b38" stopOpacity="0" />
            </radialGradient>

            {/* Golden Halo specifically behind the Bulath Atha */}
            <radialGradient id="bulathHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={accepted ? '0.62' : '0.42'} />
              <stop offset="55%" stopColor="#d97706" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
            </radialGradient>

            {/* Warm Sri Lankan Skin Tone */}
            <linearGradient id="skinTone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e3ab7d" />
              <stop offset="100%" stopColor="#c88656" />
            </linearGradient>

            {/* Royal Gold */}
            <linearGradient id="royalGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="45%" stopColor="#dfb758" />
              <stop offset="100%" stopColor="#9c6c14" />
            </linearGradient>

            {/* Kandyan Maroon Fabric */}
            <linearGradient id="kandyanMaroon" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8b1e24" />
              <stop offset="100%" stopColor="#4f0f13" />
            </linearGradient>

            {/* Ivory Silk */}
            <linearGradient id="ivorySilk" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffdf7" />
              <stop offset="100%" stopColor="#ecdab8" />
            </linearGradient>

            {/* Glossy Emerald Betel Leaf */}
            <linearGradient id="betelLeafMain" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="45%" stopColor="#15803d" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
            <linearGradient id="betelLeafSide" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>

            <filter id="softGoldShadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#5c1a1b" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* Soft Golden Temple Halo & Ornate Arch */}
          <circle cx="170" cy="132" r="124" fill="url(#coupleAura)" />
          <path
            d="M42 246 V126 C42 56 100 18 170 18 C240 18 298 56 298 126 V246"
            fill="none"
            stroke="#b88923"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeDasharray="4 5"
          />
          <path
            d="M52 246 V128 C52 64 105 28 170 28 C235 28 288 64 288 128 V246"
            fill="none"
            stroke="#c59b38"
            strokeOpacity="0.38"
            strokeWidth="1"
          />

          {/* ═══════════════ ANIMATED "ඉර" (TRADITIONAL SINHALA SUN — TOP LEFT) ═══════════════ */}
          <g transform="translate(46 40)">
            <circle cx="0" cy="0" r="30" fill="url(#iraGlow)" className="ira-pulse" />
            {/* Rotating Traditional Sri Lankan Temple Sunbeams */}
            <g className="ira-spin">
              {Array.from({ length: 12 }).map((_, i) => (
                <path
                  key={i}
                  d={i % 2 === 0 ? 'M0 -24 L2.8 -14 L-2.8 -14 Z' : 'M0 -21 Q2.5 -17 0 -13 Q-2.5 -17 0 -21 Z'}
                  fill={i % 2 === 0 ? '#c58a1c' : '#9a6510'}
                  transform={`rotate(${i * 30})`}
                />
              ))}
            </g>
            {/* Sun Disc + Classical Ornamental Inner Ring */}
            <circle cx="0" cy="0" r="13.5" fill="url(#royalGold)" stroke="#8a5a10" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="9.5" fill="none" stroke="#7c1d20" strokeOpacity="0.6" strokeWidth="0.9" strokeDasharray="2 2" />
            {/* Gentle Smiling Traditional Sun Motif */}
            <circle cx="-3.6" cy="-1.6" r="1.2" fill="#5c1a1b" />
            <circle cx="3.6" cy="-1.6" r="1.2" fill="#5c1a1b" />
            <path d="M-3.5 2.8 Q0 5.6 3.5 2.8" fill="none" stroke="#5c1a1b" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* ═══════════════ ANIMATED "හඳ" (TRADITIONAL SINHALA MOON — TOP RIGHT) ═══════════════ */}
          <g transform="translate(294 40)">
            <circle cx="0" cy="0" r="30" fill="url(#handaGlow)" className="ira-pulse" />
            <g className="handa-sway">
              {/* Luminous Antique-Gold Crescent Moon */}
              <path
                d="M5 -16 C-8 -15 -16 -5 -15 7 C-14 16 -5 21 6 19 C-2 17 -7 10 -6 1 C-5 -7 0 -13 5 -16 Z"
                fill="url(#royalGold)"
                stroke="#7c1d20"
                strokeWidth="1.1"
              />
              {/* Traditional Star Nestled inside the Crescent */}
              <path
                d="M7 -3 Q7 2 12 2 Q7 2 7 7 Q7 2 2 2 Q7 2 7 -3 Z"
                fill="#b88923"
                className="bulath-sparkle-a"
              />
              <circle cx="13" cy="-9" r="1.5" fill="#9a6510" opacity="0.85" />
              <circle cx="15" cy="9" r="1.3" fill="#7c1d20" opacity="0.7" />
            </g>
          </g>

          {/* Floating Golden Sparkle Motes */}
          <g className="bulath-sparkle-b" fill="#b88923" opacity="0.82">
            <path d="M170 28 Q170 34 176 34 Q170 34 170 40 Q170 34 164 34 Q170 34 170 28Z" />
            <circle cx="114" cy="40" r="1.8" />
            <circle cx="226" cy="40" r="1.8" />
          </g>

          {/* ═══════════════ GROOM (LEFT — KANDYAN NILAME) ═══════════════ */}
          <g
            filter="url(#softGoldShadow)"
            className={accepted ? 'couple-bow-left' : 'couple-breathe-left'}
          >
            {/* Torso / Nilame Maroon & Gold Jacket */}
            <path
              d="M66 244 C66 190 80 156 112 152 C142 156 154 190 154 244 Z"
              fill="url(#kandyanMaroon)"
              stroke="#dfb758"
              strokeWidth="1.5"
            />
            {/* Golden Brocade Puffed Shoulders */}
            <ellipse cx="83" cy="171" rx="16" ry="13" fill="url(#ivorySilk)" stroke="#dfb758" strokeWidth="1.3" />
            <ellipse cx="141" cy="171" rx="15" ry="12" fill="url(#ivorySilk)" stroke="#dfb758" strokeWidth="1.3" />
            {/* Gold Center Embroidery & Royal Necklaces (Mala) */}
            <path d="M112 154 V244" stroke="url(#royalGold)" strokeWidth="3.2" />
            <path
              d="M96 160 Q112 184 128 160"
              fill="none"
              stroke="url(#royalGold)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M92 165 Q112 196 132 165"
              fill="none"
              stroke="#fef3c7"
              strokeWidth="1.6"
              strokeDasharray="2.5 2.5"
            />
            <circle cx="112" cy="183" r="4.2" fill="url(#royalGold)" stroke="#5c1a1b" strokeWidth="1" />
            {/* Maroon & Gold Waist Sash (Tuppotti Belt) */}
            <path
              d="M72 224 Q112 232 152 224 L154 244 H70 Z"
              fill="url(#ivorySilk)"
              stroke="#c59b38"
              strokeWidth="1.4"
            />
            <path d="M72 228 Q112 236 152 228" fill="none" stroke="#8b1e24" strokeWidth="3" />

            {/* Neck */}
            <rect x="103" y="137" width="18" height="20" rx="8" fill="url(#skinTone)" />

            {/* Ears */}
            <circle cx="84" cy="112" r="6.5" fill="url(#skinTone)" />
            <circle cx="140" cy="112" r="6.5" fill="url(#skinTone)" />

            {/* Head */}
            <ellipse cx="112" cy="110" rx="28" ry="31" fill="url(#skinTone)" />
            {/* Groom Hair */}
            <path
              d="M84 108 C83 84 96 76 112 76 C128 76 141 84 140 108 C134 94 124 89 112 89 C100 89 90 94 84 108 Z"
              fill="#24120b"
            />

            {/* Royal Kandyan Four-Cornered Nilame Hat (Hathara Mulu Toppiya) */}
            <path
              d="M82 91 L92 67 L112 58 L132 67 L142 91 Q112 97 82 91 Z"
              fill="url(#ivorySilk)"
              stroke="url(#royalGold)"
              strokeWidth="2"
            />
            <path
              d="M84 89 Q112 95 140 89 L136 81 Q112 86 88 81 Z"
              fill="url(#kandyanMaroon)"
              stroke="url(#royalGold)"
              strokeWidth="1.2"
            />
            {/* Gold Crown Finial (Mal Gaha) */}
            <path d="M112 58 L108 46 L112 40 L116 46 Z" fill="url(#royalGold)" />
            <circle cx="112" cy="73" r="3.4" fill="url(#royalGold)" stroke="#7c1d20" strokeWidth="1" />

            {/* Groom Face */}
            <path d="M96 102 Q102 99 107 102" fill="none" stroke="#2a150d" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M117 102 Q122 99 128 102" fill="none" stroke="#2a150d" strokeWidth="1.8" strokeLinecap="round" />

            {accepted ? (
              <g fill="none" stroke="#24120b" strokeWidth="2.1" strokeLinecap="round">
                <path d="M97 112 Q102 106 107 112" />
                <path d="M117 112 Q122 106 127 112" />
              </g>
            ) : (
              <g className="couple-blink">
                <circle cx="102" cy="111" r="3.2" fill="#24120b" />
                <circle cx="103.2" cy="109.8" r="1.1" fill="#ffffff" />
                <circle cx="122" cy="111" r="3.2" fill="#24120b" />
                <circle cx="123.2" cy="109.8" r="1.1" fill="#ffffff" />
              </g>
            )}

            <ellipse cx="94" cy="119" rx="5" ry="2.8" fill="#e57373" opacity="0.34" />
            <ellipse cx="130" cy="119" rx="5" ry="2.8" fill="#e57373" opacity="0.34" />

            <path
              d="M104 123 Q108 120 112 122 Q116 120 120 123"
              fill="none"
              stroke="#2a150d"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d={accepted ? 'M104 126 Q112 135 120 126' : 'M105 126 Q112 132 119 126'}
              fill="none"
              stroke="#6e2320"
              strokeWidth="1.9"
              strokeLinecap="round"
            />

            {/* Groom Arm Reaching Warmly Toward Bulath Atha */}
            <path
              d="M138 175 C150 186 154 202 158 214"
              fill="none"
              stroke="url(#kandyanMaroon)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M138 175 C150 186 154 202 158 214"
              fill="none"
              stroke="#dfb758"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          {/* ═══════════════ BRIDE (RIGHT — KANDYAN OSARIYA) ═══════════════ */}
          <g
            filter="url(#softGoldShadow)"
            className={accepted ? 'couple-bow-right' : 'couple-breathe-right'}
          >
            {/* Classic Hair Bun (Konde) + Jasmine Flower Garland */}
            <circle cx="254" cy="115" r="15" fill="#22100a" />
            <path
              d="M244 101 Q258 106 263 118 Q259 127 247 129"
              fill="none"
              stroke="#fffdf7"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeDasharray="1 5.5"
            />
            <circle cx="255" cy="107" r="2.2" fill="#f3d27a" />

            {/* Ivory & Maroon Kandyan Osariya Body */}
            <path
              d="M188 244 C188 190 200 156 228 152 C258 156 272 190 272 244 Z"
              fill="url(#ivorySilk)"
              stroke="#c59b38"
              strokeWidth="1.5"
            />
            {/* Maroon & Gold Saree Palla Drape */}
            <path
              d="M204 156 L264 226 L268 244 H222 L196 172 Z"
              fill="url(#kandyanMaroon)"
              stroke="url(#royalGold)"
              strokeWidth="1.5"
            />
            {/* Puffed Osariya Jacket Sleeves */}
            <ellipse cx="199" cy="171" rx="14" ry="12" fill="url(#ivorySilk)" stroke="#dfb758" strokeWidth="1.3" />
            <ellipse cx="257" cy="171" rx="14" ry="12" fill="url(#ivorySilk)" stroke="#dfb758" strokeWidth="1.3" />
            {/* Layered Kandyan Bridal Gold Necklaces */}
            <path
              d="M214 158 Q228 174 242 158"
              fill="none"
              stroke="url(#royalGold)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M208 162 Q228 192 248 162"
              fill="none"
              stroke="url(#royalGold)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="228" cy="179" r="3.8" fill="url(#royalGold)" stroke="#7c1d20" strokeWidth="1" />

            {/* Neck */}
            <rect x="219" y="137" width="18" height="19" rx="8" fill="url(#skinTone)" />

            {/* Golden Earrings (Thodu) */}
            <circle cx="201" cy="117" r="4.5" fill="url(#royalGold)" />
            <circle cx="255" cy="117" r="4.5" fill="url(#royalGold)" />

            {/* Head */}
            <ellipse cx="228" cy="111" rx="27" ry="30" fill="url(#skinTone)" />

            {/* Hair Parting */}
            <path
              d="M201 111 C200 84 212 75 228 75 C244 75 256 84 255 111 C249 95 239 87 228 87 C217 87 207 95 201 111 Z"
              fill="#22100a"
            />

            {/* Traditional Kandyan Nalalpata */}
            <path
              d="M204 94 Q228 85 252 94"
              fill="none"
              stroke="url(#royalGold)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path d="M228 76 V92" stroke="url(#royalGold)" strokeWidth="2.2" />
            <polygon points="228,89 233,96 228,101 223,96" fill="url(#royalGold)" stroke="#7c1d20" strokeWidth="0.9" />
            <circle cx="228" cy="104" r="1.7" fill="#9f1239" />

            {/* Bride Face */}
            <path d="M212 103 Q218 100 223 103" fill="none" stroke="#24120b" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M233 103 Q238 100 244 103" fill="none" stroke="#24120b" strokeWidth="1.5" strokeLinecap="round" />

            {accepted ? (
              <g fill="none" stroke="#24120b" strokeWidth="2.1" strokeLinecap="round">
                <path d="M213 113 Q218 107 223 113" />
                <path d="M233 113 Q238 107 243 113" />
              </g>
            ) : (
              <g className="couple-blink">
                <circle cx="218" cy="112" r="3.1" fill="#24120b" />
                <circle cx="219.1" cy="110.8" r="1.1" fill="#ffffff" />
                <circle cx="238" cy="112" r="3.1" fill="#24120b" />
                <circle cx="239.1" cy="110.8" r="1.1" fill="#ffffff" />
              </g>
            )}

            <ellipse cx="210" cy="120" rx="5.2" ry="3" fill="#e57373" opacity="0.4" />
            <ellipse cx="246" cy="120" rx="5.2" ry="3" fill="#e57373" opacity="0.4" />

            <path
              d={accepted ? 'M220 125 Q228 134 236 125' : 'M221 125 Q228 131 235 125'}
              fill="none"
              stroke="#8b1e24"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Bride Arm Reaching Warmly Toward Bulath Atha */}
            <path
              d="M202 175 C190 186 186 202 182 214"
              fill="none"
              stroke="url(#ivorySilk)"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M202 175 C190 186 186 202 182 214"
              fill="none"
              stroke="#dfb758"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          {/* ═══════════════ INTERACTIVE GLOWING "බුලත් අත" (BETEL SHEAF) ═══════════════ */}
          <g
            className={accepted ? 'bulath-accepted' : 'bulath-invite'}
            style={{ transformOrigin: '170px 212px' }}
          >
            <circle cx="170" cy="206" r={accepted ? '58' : '46'} fill="url(#bulathHalo)" />
            {!accepted && (
              <circle
                cx="170"
                cy="206"
                r="38"
                fill="none"
                stroke="#fef08a"
                strokeWidth="1.4"
                strokeOpacity="0.65"
                className="bulath-ring-pulse"
              />
            )}

            <path
              d="M170 236 C144 226 130 202 138 179 C152 182 164 198 170 236 Z"
              fill="url(#betelLeafSide)"
              stroke="#bbf7d0"
              strokeWidth="0.9"
            />
            <path
              d="M170 236 C196 226 210 202 202 179 C188 182 176 198 170 236 Z"
              fill="url(#betelLeafSide)"
              stroke="#bbf7d0"
              strokeWidth="0.9"
            />
            <path
              d="M170 238 C144 224 142 192 155 168 C168 179 174 205 170 238 Z"
              fill="url(#betelLeafMain)"
              stroke="#dcfce7"
              strokeWidth="1"
            />
            <path
              d="M170 238 C196 224 198 192 185 168 C172 179 166 205 170 238 Z"
              fill="url(#betelLeafMain)"
              stroke="#dcfce7"
              strokeWidth="1"
            />
            <path
              d="M170 240 C148 228 148 192 170 162 C192 192 192 228 170 240 Z"
              fill="url(#betelLeafMain)"
              stroke="#fef08a"
              strokeWidth="1.4"
            />
            <path
              d="M170 170 V236 M170 190 Q161 196 156 204 M170 190 Q179 196 184 204 M170 206 Q160 212 155 220 M170 206 Q180 212 185 220"
              fill="none"
              stroke="#bbf7d0"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeLinecap="round"
            />

            {/* Couple's Hands Gently Cradling the Stems of the Bulath Atha */}
            <ellipse cx="155" cy="224" rx="10" ry="7" transform="rotate(-18 155 224)" fill="url(#skinTone)" stroke="#9a5b2c" strokeWidth="0.8" />
            <ellipse cx="185" cy="224" rx="10" ry="7" transform="rotate(18 185 224)" fill="url(#skinTone)" stroke="#9a5b2c" strokeWidth="0.8" />
            <path d="M189 216 L195 223" stroke="url(#royalGold)" strokeWidth="3.2" strokeLinecap="round" />

            {/* Golden Silk Thread Tie + Tiny Jasmine Bud */}
            <path d="M161 232 Q170 236 179 232" fill="none" stroke="url(#royalGold)" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="170" cy="233" r="3.6" fill="#fffdf7" stroke="#f3d27a" strokeWidth="1" />
          </g>
        </svg>

        {/* Floating Touch Prompt Pill Below the Betel Leaf */}
        <div className="-mt-3 flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold shadow-lg transition-all duration-300 ${
              accepted
                ? 'border-[#fef08a] bg-[#c59b38] text-[#2a0c0d] scale-105'
                : 'border-[#f3d27a]/85 bg-gradient-to-r from-[#5c1a1b] via-[#7b2324] to-[#5c1a1b] text-[#fef3c7] group-hover:scale-105 group-hover:border-[#fef08a]'
            }`}
            style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
          >
            <Sparkles size={13} className={accepted ? 'text-[#2a0c0d]' : 'text-[#fef08a]'} />
            {accepted ? 'ආයුබෝවන්! සාදරයෙන් පිළිගනිමු ✦' : 'බුලත් අත පිළිගන්න'}
          </span>
        </div>
      </button>

      <style>{`
        @keyframes iraSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes iraPulse {
          0%, 100% { transform: scale(0.95); opacity: 0.78; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes handaSway {
          0%, 100% { transform: rotate(-6deg) translateY(0px); }
          50% { transform: rotate(7deg) translateY(-2.5px); }
        }
        @keyframes coupleBreathe {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes coupleBlink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.08); }
        }
        @keyframes bulathInvite {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-4px) scale(1.04); }
        }
        @keyframes bulathRingPulse {
          0% { transform: scale(0.92); opacity: 0.72; }
          70% { transform: scale(1.22); opacity: 0; }
          100% { transform: scale(1.22); opacity: 0; }
        }
        @keyframes sparkleFloat {
          0%, 100% { transform: translateY(0px) scale(0.95); opacity: 0.55; }
          50% { transform: translateY(-6px) scale(1.12); opacity: 1; }
        }
        .ira-spin {
          animation: iraSpin 26s linear infinite;
        }
        .ira-pulse {
          animation: iraPulse 3.6s ease-in-out infinite;
        }
        .handa-sway {
          animation: handaSway 5.2s ease-in-out infinite;
        }
        .couple-breathe-left {
          animation: coupleBreathe 3.8s ease-in-out infinite;
        }
        .couple-breathe-right {
          animation: coupleBreathe 3.8s ease-in-out 0.45s infinite;
        }
        .couple-bow-left {
          transform: translateY(4px) rotate(3deg);
          transform-origin: 112px 230px;
          transition: transform 420ms cubic-bezier(0.2, 0.85, 0.25, 1);
        }
        .couple-bow-right {
          transform: translateY(4px) rotate(-3deg);
          transform-origin: 228px 230px;
          transition: transform 420ms cubic-bezier(0.2, 0.85, 0.25, 1);
        }
        .couple-blink {
          transform-box: fill-box;
          transform-origin: center;
          animation: coupleBlink 4.6s ease-in-out infinite;
        }
        .bulath-invite {
          animation: bulathInvite 2.5s ease-in-out infinite;
        }
        .bulath-accepted {
          transform: translateY(-10px) scale(1.16);
          transition: transform 480ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .bulath-ring-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: bulathRingPulse 2.4s ease-out infinite;
        }
        .bulath-sparkle-a {
          animation: sparkleFloat 3.2s ease-in-out infinite;
        }
        .bulath-sparkle-b {
          animation: sparkleFloat 3.6s ease-in-out 1.1s infinite;
        }
      `}</style>
    </div>
  );
}
