import React, { useEffect, useRef, useState } from 'react';
import { useSkyMood } from '../context/useSkyMood';

const WHISPER_LINES = [
  'Helping your business sail smoothly forward.',
  'Websites crafted with clarity and care.',
  'GPoS — smart billing & inventory for modern shops.',
  'Zenta — every rupee of your business, under control.',
  'Digital wedding pages, shared with a single link.',
  'Practical software built around your daily workflow.',
  'Free browser tools to make everyday work simpler.',
];

/**
 * Subtle, whisper-soft slow typewriter that gently writes one phrase at a time,
 * rests peacefully, then dissolves softly like sea mist before writing the next.
 */
function WhisperTypewriter({ mood }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [fading, setFading] = useState(false);

  const currentLine = WHISPER_LINES[lineIdx];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const id = setTimeout(() => setCharCount(currentLine.length), 0);
      return () => clearTimeout(id);
    }

    let timer;

    if (fading) {
      // After gentle fade-out completes, reset and begin the next line
      timer = setTimeout(() => {
        setFading(false);
        setCharCount(0);
        setLineIdx((prev) => (prev + 1) % WHISPER_LINES.length);
      }, 1050);
    } else if (charCount < currentLine.length) {
      // Unhurried, calm typing speed
      timer = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 64);
    } else {
      // Rest calmly after finishing the sentence, then dissolve away
      timer = setTimeout(() => {
        setFading(true);
      }, 2800);
    }

    return () => clearTimeout(timer);
  }, [charCount, currentLine, fading]);

  const textColor =
    mood === 'evening'
      ? 'text-amber-50/90 drop-shadow-[0_1px_10px_rgba(15,23,42,0.28)]'
      : mood === 'drizzle'
        ? 'text-slate-100/90 drop-shadow-[0_1px_10px_rgba(15,23,42,0.28)]'
        : 'text-slate-700/80';

  const caretColor =
    mood === 'evening'
      ? 'bg-amber-200/75'
      : mood === 'drizzle'
        ? 'bg-sky-200/75'
        : 'bg-slate-500/60';

  return (
    <div className="pointer-events-none relative z-20 -mt-3 flex min-h-8 items-center justify-center px-4 text-center sm:-mt-5">
      <p
        className={`text-xs font-medium tracking-[0.06em] transition-all duration-1000 ease-out sm:text-sm ${textColor}`}
        style={{
          opacity: fading ? 0 : 1,
          transform: fading ? 'translateY(-4px)' : 'translateY(0px)',
        }}
      >
        <span>{currentLine.slice(0, charCount)}</span>
        <span
          aria-hidden="true"
          className={`ml-0.5 inline-block h-3.5 w-[1.5px] translate-y-[2px] align-baseline transition-opacity duration-500 ${caretColor}`}
          style={{
            opacity: fading || charCount >= currentLine.length ? 0.25 : 0.85,
          }}
        />
      </p>
    </div>
  );
}

/**
 * Delicate "Mal Wasi" (gentle misty drizzle) + subtle water surface ripple rings canvas.
 * Smoothly fades in during the rainy phase and fades out as dawn returns.
 */
function MalWasiCanvas({ intensity }) {
  const canvasRef = useRef(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let animId = 0;
    let currentAlpha = 0;
    let drops = [];
    let ripples = [];

    const initDrops = () => {
      const count = width < 640 ? 55 : 95;
      drops = Array.from({ length: count }, () => ({
        x: Math.random() * (width + 180) - 90,
        y: Math.random() * height,
        len: 10 + Math.random() * 14,
        speed: 4.2 + Math.random() * 3.4,
        opacity: 0.16 + Math.random() * 0.28,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initDrops();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const tick = () => {
      // Smoothly ease current rain opacity toward target intensity (0 or 1)
      currentAlpha += (intensityRef.current - currentAlpha) * 0.018;
      ctx.clearRect(0, 0, width, height);

      if (currentAlpha > 0.01) {
        const waterLineY = height * 0.78;
        ctx.lineCap = 'round';

        for (let i = 0; i < drops.length; i++) {
          const d = drops[i];
          d.x -= d.speed * 0.24; // gentle breeze angle
          d.y += d.speed;

          if (d.y > waterLineY + Math.random() * (height * 0.2)) {
            // Spawn a delicate concentric ripple on the water surface
            if (ripples.length < 28 && Math.random() < 0.35) {
              ripples.push({
                x: d.x,
                y: Math.min(height - 10, waterLineY + Math.random() * (height * 0.18)),
                r: 1.5,
                maxR: 12 + Math.random() * 14,
                alpha: 0.38,
              });
            }
            d.x = Math.random() * (width + 180) - 40;
            d.y = -20 - Math.random() * 60;
          }

          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.len * 0.24, d.y + d.len);
          ctx.strokeStyle = `rgba(219, 234, 254, ${(d.opacity * currentAlpha).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        // Draw delicate raindrop splash rings on the water
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.r += 0.38;
          rp.alpha *= 0.945;

          if (rp.r >= rp.maxR || rp.alpha < 0.015) {
            ripples.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(226, 232, 240, ${(rp.alpha * currentAlpha).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
}

/**
 * Pure, Living Sri Lankan Coastal Hero (#home):
 * - Zero text, zero buttons, zero clutter.
 * - Main Sri Lankan Oruwa gently crafts itself piece by piece on load.
 * - Environment slowly transforms through Morning -> Golden Sunset ("Hawas wenawa")
 *   -> Misty Drizzle ("Mal wasi") -> Fresh Morning in a serene infinite cycle.
 * - Distant Oruwa boats slowly glide across the horizon.
 */
export default function PieceAssemblySection() {
  const { mood, setMood } = useSkyMood();
  const [stage, setStage] = useState(0);
  const [breeze, setBreeze] = useState({ x: 0, y: 0 });

  // 1. Slow piece-by-piece Oruwa assembly immediately on load
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const id = setTimeout(() => setStage(8), 0);
      return () => clearTimeout(id);
    }

    const timings = [
      { s: 1, ms: 280 },
      { s: 2, ms: 1020 },
      { s: 3, ms: 1800 },
      { s: 4, ms: 2580 },
      { s: 5, ms: 3360 },
      { s: 6, ms: 4200 },
      { s: 7, ms: 5250 },
      { s: 8, ms: 6150 },
    ];

    const timers = timings.map(({ s, ms }) =>
      setTimeout(() => setStage(s), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  // 2. Slow atmospheric cycle: Morning -> Evening Sunset -> Gentle Drizzle -> Morning
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const sequence = [
      { next: 'evening', delay: 9500 },  // Slowly turns golden evening after Oruwa sails
      { next: 'drizzle', delay: 20500 }, // Soft twilight mal-wasi drizzle begins
      { next: 'morning', delay: 32500 }, // Rain clears, fresh morning returns
    ];

    let cycleTimers = [];
    const startCycle = () => {
      cycleTimers = sequence.map(({ next, delay }) =>
        setTimeout(() => setMood(next), delay),
      );
    };

    startCycle();
    const loopId = setInterval(startCycle, 39000);

    return () => {
      clearInterval(loopId);
      cycleTimers.forEach(clearTimeout);
    };
  }, [setMood]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setBreeze({ x: nx, y: ny });
  };

  const handlePointerLeave = () => setBreeze({ x: 0, y: 0 });

  const pieceStyle = (requiredStage, hiddenTransform, delayMs = 0) => ({
    opacity: stage >= requiredStage ? 1 : 0,
    transform: stage >= requiredStage ? 'translate(0px, 0px) rotate(0deg) scale(1)' : hiddenTransform,
    transition: `opacity 950ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 1100ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
    transformBox: 'fill-box',
    transformOrigin: 'center',
  });

  const isSailing = stage >= 8;
  const isEvening = mood === 'evening';
  const isDrizzle = mood === 'drizzle';

  // Smooth sun position & color transitions across Morning -> Evening -> Drizzle
  const sunY = isEvening ? 248 : isDrizzle ? 278 : 138;
  const sunOpacity = isDrizzle ? 0.12 : isEvening ? 0.92 : 0.78;
  const sunColor = isEvening ? '#fb923c' : '#fef3c7';
  const cloudFill = isEvening ? '#fed7aa' : isDrizzle ? '#94a3b8' : '#ffffff';
  const cloudOpacity = isDrizzle ? 0.8 : isEvening ? 0.68 : 0.74;

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Swag Solutions — Living Sri Lankan Coastal Oruwa"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden border-b border-slate-300/70 px-6 pb-10 pt-24"
    >
      <h1 className="sr-only">
        Swag Solutions — Software Company, POS Systems (GPoS), Zenta Accounting Software &amp; Website Design in Dambulla, Sri Lanka
      </h1>

      {/* ── Layered Cross-Fading Atmospheric Sky Backdrops (5s silky transitions) ── */}
      {/* Morning Sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-[5000ms] ease-in-out"
        style={{
          opacity: mood === 'morning' ? 1 : 0,
          background: 'linear-gradient(180deg, #cfe0f4 0%, #e5eef8 56%, #d5e5f4 100%)',
        }}
      />
      {/* Golden Evening Sunset Sky ("Hawas Wenawa") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-[5000ms] ease-in-out"
        style={{
          opacity: isEvening ? 1 : 0,
          background: 'linear-gradient(180deg, #5b729c 0%, #c88d87 38%, #f2b487 68%, #d6a48e 100%)',
        }}
      />
      {/* Soft Misty Drizzle Sky ("Mal Wasi") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-[5000ms] ease-in-out"
        style={{
          opacity: isDrizzle ? 1 : 0,
          background: 'linear-gradient(180deg, #4b617a 0%, #7d93ad 45%, #a3b5ca 75%, #8ca1b8 100%)',
        }}
      />

      {/* Delicate Mal-Wasi Rain & Water Ripple Canvas */}
      <MalWasiCanvas intensity={isDrizzle ? 1 : 0} />

      <style>{`
        @keyframes oruwaBob {
          0%, 100% { transform: translateY(0px) rotate(-0.8deg); }
          50% { transform: translateY(-7px) rotate(1.1deg); }
        }
        @keyframes waveSlideA {
          0% { transform: translateX(0px); }
          50% { transform: translateX(-38px); }
          100% { transform: translateX(0px); }
        }
        @keyframes waveSlideB {
          0% { transform: translateX(0px); }
          50% { transform: translateX(34px); }
          100% { transform: translateX(0px); }
        }
        @keyframes cloudDrift {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(28px); }
        }
        @keyframes flagFlutter {
          0%, 100% { transform: skewY(0deg) scaleX(1); }
          50% { transform: skewY(-5deg) scaleX(0.93); }
        }
        @keyframes birdGlide {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(22px, -7px); }
        }
        @keyframes sailLeftToRight {
          0% { transform: translateX(-140px); opacity: 0; }
          8% { opacity: 0.55; }
          92% { opacity: 0.55; }
          100% { transform: translateX(1120px); opacity: 0; }
        }
        @keyframes sailRightToLeft {
          0% { transform: translateX(1100px); opacity: 0; }
          8% { opacity: 0.42; }
          92% { opacity: 0.42; }
          100% { transform: translateX(-160px); opacity: 0; }
        }
        @keyframes lanternPulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.16); }
        }
        .oruwa-sailing {
          animation: oruwaBob 4.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center bottom;
        }
        .wave-a { animation: waveSlideA 9s ease-in-out infinite; }
        .wave-b { animation: waveSlideB 12s ease-in-out infinite; }
        .cloud-drift { animation: cloudDrift 18s ease-in-out infinite; }
        .flag-flutter {
          animation: flagFlutter 2.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: left center;
        }
        .bird-glide { animation: birdGlide 8s ease-in-out infinite; }
        .distant-boat-1 { animation: sailLeftToRight 34s linear infinite; }
        .distant-boat-2 { animation: sailRightToLeft 46s linear 7s infinite; }
        .distant-boat-3 { animation: sailLeftToRight 58s linear 18s infinite; }
        .lantern-glow {
          animation: lanternPulse 2.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        @media (prefers-reduced-motion: reduce) {
          .oruwa-sailing, .wave-a, .wave-b, .cloud-drift, .flag-flutter,
          .bird-glide, .distant-boat-1, .distant-boat-2, .distant-boat-3, .lantern-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Full-Width Subtle Bottom Water Horizon Waves (adapts smoothly to sky mood) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden">
        <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="h-28 w-full sm:h-36">
          <path
            className="wave-b transition-colors duration-[4500ms]"
            d="M-60 66 Q140 40 340 66 T740 66 T1140 66 T1520 66 L1520 150 L-60 150 Z"
            fill={isEvening ? '#f59e0b' : isDrizzle ? '#475569' : '#93c5fd'}
            fillOpacity={isEvening ? '0.2' : isDrizzle ? '0.24' : '0.26'}
          />
          <path
            className="wave-a transition-colors duration-[4500ms]"
            d="M-60 88 Q160 66 380 88 T820 88 T1260 88 T1560 88 L1560 150 L-60 150 Z"
            fill={isEvening ? '#ea580c' : isDrizzle ? '#334155' : '#3b82f6'}
            fillOpacity={isEvening ? '0.16' : isDrizzle ? '0.2' : '0.16'}
          />
        </svg>
      </div>

      {/* Centered Scenic Coastal Oruwa Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center">
        <svg
          viewBox="0 0 960 400"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Animated Sri Lankan Oruwa assembling piece by piece with changing sky, sunset, drizzle, and distant sailing boats"
        >
          <defs>
            <radialGradient id="sunGlowMorning" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#93c5fd" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sunGlowEvening" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fb923c" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="lanternRadial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="hullMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="55%" stopColor="#0f2540" />
              <stop offset="100%" stopColor="#091628" />
            </linearGradient>
            <linearGradient id="hullAccent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <linearGradient id="floatWood" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="50%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            <linearGradient id="sailPanel1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
            <linearGradient id="sailPanel2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="sailPanel3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>

            <filter id="softShadow" x="-15%" y="-15%" width="130%" height="135%">
              <feDropShadow dx="0" dy="12" stdDeviation="9" floodColor="#0f172a" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* ── Sky, Setting Sun, Clouds & Birds (gentle breeze parallax) ── */}
          <g
            style={{
              transform: `translate(${(-breeze.x * 12).toFixed(1)}px, ${(-breeze.y * 6).toFixed(1)}px)`,
              transition: 'transform 450ms ease-out',
            }}
          >
            {/* Sun that slowly sets toward the horizon in the evening */}
            <g
              style={{
                transform: `translateY(${sunY - 138}px)`,
                opacity: sunOpacity,
                transition: 'transform 5200ms ease-in-out, opacity 4500ms ease-in-out',
              }}
            >
              <circle
                cx="675"
                cy="138"
                r="128"
                fill={isEvening ? 'url(#sunGlowEvening)' : 'url(#sunGlowMorning)'}
              />
              <circle
                cx="675"
                cy="138"
                r="35"
                fill={sunColor}
                style={{ transition: 'fill 4500ms ease-in-out' }}
              />
            </g>

            {/* Shimmering Golden Sunset Water Reflection Path */}
            <g
              style={{
                opacity: isEvening ? 0.55 : 0,
                transition: 'opacity 4500ms ease-in-out',
              }}
            >
              <ellipse cx="675" cy="316" rx="76" ry="5" fill="#fde68a" opacity="0.65" />
              <ellipse cx="675" cy="328" rx="54" ry="4" fill="#fb923c" opacity="0.55" />
              <ellipse cx="675" cy="340" rx="36" ry="3" fill="#fde68a" opacity="0.45" />
            </g>

            {/* Drifting Clouds (shift color for morning / sunset / rain clouds) */}
            <g
              className="cloud-drift"
              opacity={cloudOpacity}
              style={{ transition: 'opacity 4000ms ease-in-out' }}
            >
              <path
                d="M120 112 C120 96 136 86 154 91 C164 74 196 74 208 91 C224 88 238 98 238 112 Z"
                fill={cloudFill}
                style={{ transition: 'fill 4500ms ease-in-out' }}
              />
              <path
                d="M420 76 C420 65 432 58 446 62 C454 50 476 50 486 62 C498 60 508 67 508 76 Z"
                fill={cloudFill}
                opacity="0.72"
                style={{ transition: 'fill 4500ms ease-in-out' }}
              />
              <path
                d="M715 98 C715 86 729 78 743 82 C752 69 778 69 788 82 C802 80 814 88 814 98 Z"
                fill={cloudFill}
                style={{ transition: 'fill 4500ms ease-in-out' }}
              />
            </g>

            {/* Gliding Sea Birds (fade softly during rain) */}
            <g
              className="bird-glide"
              stroke={isEvening ? '#475569' : '#64748b'}
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
              style={{
                opacity: isDrizzle ? 0.15 : 0.58,
                transition: 'opacity 3500ms ease',
              }}
            >
              <path d="M285 116 Q293 108 301 116 Q309 108 317 116" />
              <path d="M327 100 Q332 95 337 100 Q342 95 347 100" />
              <path d="M620 82 Q626 76 632 82 Q638 76 644 82" />
            </g>
          </g>

          {/* ── DISTANT SAILING ORUWA BOATS ("Thawa oru ehema yanawa") ── */}
          <g
            style={{
              opacity: isSailing ? 1 : 0,
              transition: 'opacity 2200ms ease',
            }}
          >
            {/* Distant Oruwa 1 — sailing left to right on far horizon */}
            <g className="distant-boat-1">
              <g transform="translate(0, 258) scale(0.32)">
                <path d="M40 96 C62 118 118 122 162 94 C132 103 76 103 40 96 Z" fill="#1e3a5f" />
                <path d="M98 98 L100 22" stroke="#475569" strokeWidth="4" />
                <path d="M84 36 Q124 28 148 24 Q156 62 146 86 Q116 90 86 90 Z" fill={isEvening ? '#fdba74' : '#cbd5e1'} />
                <path d="M24 114 Q52 109 80 114 Q52 119 24 114 Z" fill="#334155" />
              </g>
            </g>

            {/* Distant Oruwa 2 — sailing right to left further out */}
            <g className="distant-boat-2">
              <g transform="translate(0, 268) scale(-0.24, 0.24)">
                <path d="M40 96 C62 118 118 122 162 94 C132 103 76 103 40 96 Z" fill="#334155" />
                <path d="M98 98 L100 22" stroke="#475569" strokeWidth="4" />
                <path d="M84 36 Q124 28 148 24 Q156 62 146 86 Q116 90 86 90 Z" fill={isEvening ? '#fed7aa' : '#94a3b8'} />
              </g>
            </g>

            {/* Distant Oruwa 3 — gentle mid-horizon silhouette */}
            <g className="distant-boat-3">
              <g transform="translate(0, 264) scale(0.2)">
                <path d="M40 96 C62 118 118 122 162 94 C132 103 76 103 40 96 Z" fill="#1e293b" />
                <path d="M98 98 L100 24" stroke="#475569" strokeWidth="4" />
                <path d="M84 38 Q124 30 148 26 Q156 62 146 86 Q116 90 86 90 Z" fill={isEvening ? '#fca5a5' : '#e2e8f0'} />
              </g>
            </g>
          </g>

          {/* ── MAIN HERO SRI LANKAN ORUWA (Assembles Piece by Piece, then Sails) ── */}
          <g
            style={{
              transform: `translate(${(breeze.x * 9).toFixed(1)}px, ${(breeze.y * 4).toFixed(1)}px)`,
              transition: 'transform 450ms ease-out',
            }}
          >
            <g className={isSailing ? 'oruwa-sailing' : ''} filter="url(#softShadow)">
              <ellipse
                cx="485"
                cy="318"
                rx="188"
                ry="14"
                fill="#1e3a5f"
                opacity={stage >= 1 ? 0.16 : 0}
                style={{ transition: 'opacity 1s ease' }}
              />

              {/* PIECE 5: Mast & Cross Spars */}
              <g style={pieceStyle(5, 'translate(0px, -110px) rotate(-14deg)')}>
                <path
                  d="M468 278 Q463 180 474 72"
                  stroke="#78350f"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M412 108 Q490 92 595 76"
                  stroke="#92400e"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M424 236 Q510 226 602 212"
                  stroke="#92400e"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* PIECE 6: Billowing 3-Panel Sail */}
              <g>
                <path
                  d="M422 108 Q472 100 508 92 Q522 162 512 226 Q468 232 428 235 Q444 172 422 108 Z"
                  fill="url(#sailPanel1)"
                  stroke="#cbd5e1"
                  strokeWidth="1.2"
                  style={pieceStyle(6, 'translate(-85px, -55px) rotate(-18deg) scale(0.72)', 0)}
                />
                <path
                  d="M508 92 Q546 85 568 81 Q584 150 572 217 Q545 222 512 226 Q522 162 508 92 Z"
                  fill="url(#sailPanel2)"
                  style={pieceStyle(6, 'translate(10px, -95px) rotate(12deg) scale(0.7)', 220)}
                />
                <path
                  d="M568 81 Q586 78 598 76 Q614 146 602 212 Q588 215 572 217 Q584 150 568 81 Z"
                  fill="url(#sailPanel3)"
                  style={pieceStyle(6, 'translate(95px, -45px) rotate(22deg) scale(0.7)', 420)}
                />
              </g>

              {/* PIECE 7: Rigging Ropes & Fluttering Pennant Flag */}
              <g style={pieceStyle(7, 'translate(0px, -35px) scale(0.9)')}>
                <path
                  d="M474 74 L330 270 M474 74 L630 268 M595 76 L628 268"
                  stroke="#475569"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                  fill="none"
                  opacity="0.65"
                />
                <g className={isSailing ? 'flag-flutter' : ''}>
                  <path d="M474 72 L512 64 L504 74 L512 83 L474 80 Z" fill="#f59e0b" />
                </g>
              </g>

              {/* PIECE 1: Carved Dugout Hull */}
              <g style={pieceStyle(1, 'translate(-150px, 55px) rotate(-10deg)')}>
                <path
                  d="M312 262 C345 304 415 316 490 316 C565 316 626 302 652 256 C634 268 572 276 488 276 C402 276 336 270 312 262 Z"
                  fill="url(#hullMain)"
                />
                <path d="M312 262 Q296 244 294 232 Q308 242 325 264 Z" fill="#1e3a5f" />
                <path d="M652 256 Q666 238 668 228 Q656 238 640 260 Z" fill="#1e3a5f" />
              </g>

              {/* PIECE 2: Timber Trim & Deck Planks */}
              <g style={pieceStyle(2, 'translate(0px, -65px) rotate(6deg)')}>
                <path
                  d="M324 268 C365 278 424 282 488 282 C554 282 612 276 642 264 L636 274 C606 285 552 290 488 290 C424 290 368 286 331 276 Z"
                  fill="url(#hullAccent)"
                />
                <rect x="405" y="266" width="22" height="7" rx="3" fill="#d97706" opacity="0.9" />
                <rect x="462" y="267" width="26" height="7" rx="3" fill="#d97706" opacity="0.9" />
                <rect x="526" y="266" width="22" height="7" rx="3" fill="#d97706" opacity="0.9" />
              </g>

              {/* PIECE 3: Curved Outrigger Booms */}
              <g style={pieceStyle(3, 'translate(120px, -60px) rotate(18deg)')}>
                <path
                  d="M428 276 C402 246 355 246 332 292"
                  stroke="#92400e"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M542 276 C568 246 615 248 640 295"
                  stroke="#92400e"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="428" cy="276" r="4" fill="#f59e0b" />
                <circle cx="542" cy="276" r="4" fill="#f59e0b" />
              </g>

              {/* PIECE 4: Outrigger Balancing Float */}
              <g style={pieceStyle(4, 'translate(160px, 50px) rotate(12deg)')}>
                <path
                  d="M276 300 C318 292 365 292 404 300 C368 308 316 308 276 300 Z"
                  fill="url(#floatWood)"
                />
                <path
                  d="M582 302 C622 295 662 295 696 302 C664 309 618 309 582 302 Z"
                  fill="url(#floatWood)"
                  opacity="0.88"
                />
              </g>

              {/* Warm Traditional Bow Lantern (glows gently during evening & drizzle) */}
              <g
                style={{
                  opacity: isSailing && (isEvening || isDrizzle) ? 1 : 0,
                  transition: 'opacity 3000ms ease-in-out',
                }}
              >
                <g className="lantern-glow">
                  <circle cx="648" cy="252" r="24" fill="url(#lanternRadial)" />
                  <circle cx="648" cy="252" r="4.5" fill="#fef08a" />
                </g>
              </g>
            </g>
          </g>

          {/* Subtle Local Water Ripples */}
          <g className="wave-a">
            <path
              d="M120 326 Q220 318 320 326 T520 326 T720 326 T880 324"
              stroke={isEvening ? '#fbbf24' : isDrizzle ? '#e2e8f0' : '#3b82f6'}
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.38"
              style={{ transition: 'stroke 4000ms ease' }}
            />
            <path
              d="M260 344 Q355 337 450 344 T640 344 T790 342"
              stroke={isEvening ? '#fb923c' : isDrizzle ? '#cbd5e1' : '#0d9488'}
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.3"
              style={{ transition: 'stroke 4000ms ease' }}
            />
          </g>
        </svg>

        {/* Subtle Slow-Writing Phrases Centered Directly Beneath the Oruwa */}
        <WhisperTypewriter mood={mood} />
      </div>
    </section>
  );
}
