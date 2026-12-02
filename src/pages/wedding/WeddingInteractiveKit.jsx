import React, { useEffect, useRef, useState } from 'react';
import { CalendarPlus, Heart, Sparkles } from 'lucide-react';

/**
 * Full-screen golden sparkle & petal burst canvas overlay.
 * Triggered when the twin rings interlock or when a guest showers blessings.
 */
export function CelebrationBurstCanvas({ burstTick, theme = 'classic' }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    if (!burstTick || typeof window === 'undefined') return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const cx = width * 0.5;
    const cy = height * 0.45;

    const palette =
      theme === 'sinhala'
        ? ['#c59b38', '#fef08a', '#f7dfa0', '#b91c1c', '#fffbeb']
        : theme === 'navy'
          ? ['#dfb76c', '#fef08a', '#f8fafc', '#fda4af', '#93c5fd']
          : ['#c9a84c', '#fef3c7', '#86efac', '#fda4af', '#ffffff'];

    const next = Array.from({ length: 68 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.6 + Math.random() * 8.5;
      return {
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 3 + Math.random() * 5.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        alpha: 1,
        decay: 0.01 + Math.random() * 0.012,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape: Math.random() > 0.45 ? 'petal' : 'star',
      };
    });

    particlesRef.current = [...particlesRef.current.slice(-80), ...next];
  }, [burstTick, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const list = particlesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.11; // soft floating gravity
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01 || p.y > height + 30) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // 4-point diamond sparkle
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        }
        ctx.restore();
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
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 140,
      }}
    />
  );
}

/**
 * Unique "Interlocking Twin Rings Slide Reveal" intro screen.
 * Guests slide or tap to glide two golden wedding rings together until they interlock,
 * triggering a golden sparkle burst that smoothly unveils the invitation.
 */
export function TwinRingsReveal({
  bride,
  groom,
  guest,
  theme = 'classic',
  open,
  onUnlocked,
}) {
  const [progress, setProgress] = useState(0); // 0 .. 1
  const [united, setUnited] = useState(false);
  const [closing, setClosing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef(null);
  const draggingRef = useRef(false);

  const isNavy = theme === 'navy';

  const triggerUnite = () => {
    if (united) return;
    setIsDragging(false);
    setProgress(1);
    setUnited(true);
    setTimeout(() => setClosing(true), 820);
    setTimeout(() => {
      onUnlocked?.();
    }, 1520);
  };

  const updateFromClientX = (clientX) => {
    const track = trackRef.current;
    if (!track || united) return;
    const rect = track.getBoundingClientRect();
    const pad = 28;
    const usable = Math.max(1, rect.width - pad * 2);
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left - pad) / usable));
    setProgress(ratio);
    if (ratio >= 0.88) {
      draggingRef.current = false;
      setIsDragging(false);
      triggerUnite();
    }
  };

  const handlePointerDown = (e) => {
    if (united) return;
    draggingRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || united) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (!united && progress < 0.88) {
      setProgress(0);
    }
  };

  if (!open) return null;

  // Ring horizontal travel toward center as slider progresses
  const offsetPx = Math.round((1 - progress) * 74);
  const glowScale = 0.7 + progress * 0.65;

  const bgGradient = isNavy
    ? 'radial-gradient(ellipse at 50% 35%, #162f58 0%, #091325 58%, #040812 100%)'
    : 'radial-gradient(ellipse at 50% 35%, #345b25 0%, #1d3517 58%, #101f0d 100%)';

  const gold = isNavy ? '#dfb76c' : '#e0c06c';
  const cream = isNavy ? '#fffef9' : '#fdf8f0';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Unite the wedding rings to open the invitation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 20px',
        background: bgGradient,
        opacity: closing ? 0 : 1,
        transform: closing ? 'scale(1.04)' : 'scale(1)',
        transition: 'opacity 700ms ease, transform 700ms ease',
        userSelect: 'none',
        touchAction: 'none',
      }}
    >
      {/* Subtle Decorative Double Frame */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 14,
          borderRadius: 18,
          border: `1px solid ${gold}38`,
          pointerEvents: 'none',
        }}
      />

      {/* Ambient Center Halo */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 340,
          height: 340,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${gold}${united ? '44' : '22'} 0%, transparent 70%)`,
          transform: `scale(${united ? 1.75 : glowScale})`,
          transition: united ? 'transform 750ms ease-out, opacity 600ms ease' : 'transform 120ms linear',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 440, width: '100%' }}>
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '.62rem',
            letterSpacing: '.45em',
            textTransform: 'uppercase',
            color: gold,
            opacity: 0.9,
            marginBottom: 10,
          }}
        >
          {guest && guest !== 'Dear Guest' ? `Specially for ${guest}` : 'A Sacred Union Awaits'}
        </p>

        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: 'italic',
            fontSize: 'clamp(2rem, 8vw, 3rem)',
            color: cream,
            lineHeight: 1.15,
            margin: 0,
            textShadow: '0 6px 26px rgba(0,0,0,0.35)',
          }}
        >
          {bride} <span style={{ color: gold, fontWeight: 400 }}>&amp;</span> {groom}
        </h2>

        {/* Interactive Interlocking Twin Rings SVG Stage */}
        <div
          onClick={triggerUnite}
          style={{
            position: 'relative',
            height: 175,
            margin: '18px auto 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          title="Tap or slide below to unite the rings"
        >
          <svg viewBox="0 0 340 160" style={{ width: '100%', maxWidth: 340, height: 'auto', overflow: 'visible' }}>
            <defs>
              <linearGradient id="ringGoldA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff7d6" />
                <stop offset="35%" stopColor={gold} />
                <stop offset="70%" stopColor="#a67c24" />
                <stop offset="100%" stopColor="#f5dfa0" />
              </linearGradient>
              <linearGradient id="ringGoldB" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="40%" stopColor="#eab308" />
                <stop offset="75%" stopColor="#9a6e1c" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
              <filter id="ringGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor={gold} floodOpacity="0.45" />
              </filter>
            </defs>

            {/* Connecting subtle golden thread */}
            <line
              x1="60"
              y1="82"
              x2="280"
              y2="82"
              stroke={gold}
              strokeOpacity={0.22 + progress * 0.4}
              strokeWidth="1"
              strokeDasharray="4 5"
            />

            {/* Left Ring (Bride's Diamond Ring) */}
            <g
              filter="url(#ringGlow)"
              style={{
                transform: `translateX(${-offsetPx}px) rotate(${(-12 + progress * 12).toFixed(1)}deg)`,
                transformBox: 'fill-box',
                transformOrigin: 'center',
                transition: isDragging ? 'none' : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <circle cx="152" cy="84" r="38" fill="none" stroke="url(#ringGoldA)" strokeWidth="7.5" />
              <circle cx="152" cy="84" r="38" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" />
              {/* Sparkling Diamond Crown */}
              <polygon
                points="152,33 161,44 152,51 143,44"
                fill="#ffffff"
                stroke={gold}
                strokeWidth="1.2"
              />
              <polygon points="152,33 157,44 152,51 147,44" fill="#e0f2fe" opacity="0.85" />
            </g>

            {/* Right Ring (Groom's Golden Band) */}
            <g
              filter="url(#ringGlow)"
              style={{
                transform: `translateX(${offsetPx}px) rotate(${(12 - progress * 12).toFixed(1)}deg)`,
                transformBox: 'fill-box',
                transformOrigin: 'center',
                transition: isDragging ? 'none' : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <circle cx="188" cy="84" r="38" fill="none" stroke="url(#ringGoldB)" strokeWidth="8" />
              <circle cx="188" cy="84" r="38" fill="none" stroke="#fffbeb" strokeOpacity="0.3" strokeWidth="1.3" />
            </g>

            {/* Interlocking Center Flash Sparkle */}
            <g
              style={{
                opacity: united ? 1 : progress * 0.45,
                transform: `scale(${united ? 1.4 : 0.4 + progress * 0.6})`,
                transformBox: 'fill-box',
                transformOrigin: 'center',
                transition: 'all 420ms ease-out',
              }}
            >
              <path
                d="M170 60 Q170 84 194 84 Q170 84 170 108 Q170 84 146 84 Q170 84 170 60 Z"
                fill="#fef9c3"
              />
            </g>
          </svg>
        </div>

        {/* Interactive Slide-to-Unite Track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            position: 'relative',
            height: 54,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.08)',
            border: `1px solid ${gold}55`,
            backdropFilter: 'blur(12px)',
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: united ? 'default' : 'grab',
            overflow: 'hidden',
          }}
        >
          {/* Progress Fill Glow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${Math.max(12, progress * 100)}%`,
              background: `linear-gradient(90deg, ${gold}22, ${gold}66)`,
              transition: isDragging ? 'none' : 'width 350ms ease',
              pointerEvents: 'none',
            }}
          />

          <span
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: "'Jost', sans-serif",
              fontSize: '.72rem',
              fontWeight: 600,
              letterSpacing: '.24em',
              textTransform: 'uppercase',
              color: cream,
              opacity: united ? 1 : Math.max(0.25, 0.9 - progress * 0.7),
              paddingLeft: united ? 0 : 34,
            }}
          >
            {united ? '✦ Forever Begins ✦' : 'Slide to Unite Rings'}
          </span>

          {/* Draggable Golden Knob */}
          {!united && (
            <div
              style={{
                position: 'absolute',
                left: `calc(${progress * 100}% - ${progress * 48}px + 4px)`,
                width: 46,
                height: 46,
                borderRadius: '50%',
                background: `linear-gradient(135deg, #fff7d6 0%, ${gold} 60%, #a67c24 100%)`,
                boxShadow: `0 4px 16px ${gold}80`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0f172a',
                transition: isDragging ? 'none' : 'left 350ms cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <Sparkles size={18} />
            </div>
          )}
        </div>

        {/* One-tap fallback link for accessibility & instant opening */}
        {!united && (
          <button
            type="button"
            onClick={triggerUnite}
            style={{
              marginTop: 14,
              background: 'transparent',
              border: 'none',
              color: gold,
              fontFamily: "'Jost', sans-serif",
              fontSize: '.7rem',
              letterSpacing: '.22em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              opacity: 0.8,
            }}
          >
            or tap here to open invitation
          </button>
        )}
      </div>
    </div>
  );
}

const QUICK_BLESSINGS = [
  'Wishing you a lifetime of love ♥',
  'May your journey be forever blessed ✦',
  'Two hearts, one beautiful forever',
];

/**
 * Interactive Blessing & Petal Shower widget placed inside the invitation card.
 * Tapping launches a golden sparkle/petal shower & floating blessing ribbon.
 */
export function BlessingShowerWidget({ bride, groom, theme = 'classic', onBurst }) {
  const [count, setCount] = useState(24);
  const [floatingWish, setFloatingWish] = useState(null);
  const isNavy = theme === 'navy';

  const sendBlessing = (text) => {
    setCount((c) => c + 1);
    setFloatingWish({ id: Date.now(), text });
    onBurst?.();
  };

  useEffect(() => {
    if (!floatingWish) return;
    const id = setTimeout(() => setFloatingWish(null), 2600);
    return () => clearTimeout(id);
  }, [floatingWish]);

  const accent = isNavy ? '#dfb76c' : '#c9a84c';
  const surface = isNavy
    ? 'linear-gradient(135deg, #0b1a34 0%, #13294d 100%)'
    : 'linear-gradient(135deg, #fdf8ec 0%, #f5edcc 100%)';
  const textColor = isNavy ? '#fffef9' : '#1a2e1a';
  const subColor = isNavy ? '#f3e1b9' : '#4a5a36';

  return (
    <div
      style={{
        position: 'relative',
        margin: '0 24px 22px',
        borderRadius: 10,
        padding: '20px 18px',
        background: surface,
        border: `1px solid ${accent}66`,
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <p
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '.54rem',
          letterSpacing: '.42em',
          textTransform: 'uppercase',
          color: accent,
          marginBottom: 8,
        }}
      >
        Interactive Blessing
      </p>
      <p
        style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: 'italic',
          fontSize: '1.15rem',
          color: textColor,
          margin: '0 0 6px',
        }}
      >
        Shower Blessings on {bride} &amp; {groom}
      </p>
      <p
        style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '.74rem',
          color: subColor,
          opacity: 0.85,
          marginBottom: 14,
        }}
      >
        {count} heartfelt blessings sent
      </p>

      <button
        type="button"
        onClick={() => sendBlessing(QUICK_BLESSINGS[count % QUICK_BLESSINGS.length])}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '10px 20px',
          borderRadius: 999,
          border: `1px solid ${accent}`,
          background: isNavy ? 'rgba(223,183,108,0.16)' : '#2a4a1e',
          color: isNavy ? '#fffef9' : '#fdf8f0',
          fontFamily: "'Jost', sans-serif",
          fontSize: '.75rem',
          fontWeight: 600,
          letterSpacing: '.14em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
          transition: 'transform 0.2s ease',
        }}
      >
        <Heart size={14} color={isNavy ? '#fda4af' : '#e8d5a3'} />
        Tap to Shower Blessings
      </button>

      {/* Quick Blessing Chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginTop: 12 }}>
        {QUICK_BLESSINGS.map((msg) => (
          <button
            key={msg}
            type="button"
            onClick={() => sendBlessing(msg)}
            style={{
              fontSize: '.68rem',
              fontFamily: "'Jost', sans-serif",
              padding: '5px 10px',
              borderRadius: 999,
              border: `1px solid ${accent}44`,
              background: isNavy ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.75)',
              color: textColor,
              cursor: 'pointer',
            }}
          >
            {msg}
          </button>
        ))}
      </div>

      {/* Floating Wish Toast */}
      {floatingWish && (
        <div
          key={floatingWish.id}
          style={{
            marginTop: 12,
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontSize: '1.05rem',
            color: accent,
            animation: 'wishFloatUp 2.5s ease-out forwards',
          }}
        >
          ✦ {floatingWish.text} ✦
        </div>
      )}

      <style>{`
        @keyframes wishFloatUp {
          0% { opacity: 0; transform: translateY(10px); }
          20% { opacity: 1; transform: translateY(0); }
          80% { opacity: 1; transform: translateY(-4px); }
          100% { opacity: 0; transform: translateY(-14px); }
        }
      `}</style>
    </div>
  );
}

/**
 * One-click Google Calendar link button for wedding dates.
 */
export function AddToCalendarButton({ bride, groom, venue, location, date, month, theme = 'classic' }) {
  const isNavy = theme === 'navy';
  const title = encodeURIComponent(`Wedding of ${bride} & ${groom}`);
  const detailsText = encodeURIComponent(`Celebrating the wedding of ${bride} & ${groom} at ${venue}, ${location}.`);
  const loc = encodeURIComponent(`${venue}, ${location}`);

  const parsed = new Date(`${month} ${date} 09:00:00`);
  const validDate = !Number.isNaN(parsed.getTime()) ? parsed : new Date('2026-11-15T09:00:00');
  const y = validDate.getFullYear();
  const m = String(validDate.getMonth() + 1).padStart(2, '0');
  const d = String(validDate.getDate()).padStart(2, '0');
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${y}${m}${d}T033000Z/${y}${m}${d}T103000Z&details=${detailsText}&location=${loc}`;

  return (
    <a
      href={calendarUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 14,
        padding: '9px 18px',
        borderRadius: 999,
        textDecoration: 'none',
        fontFamily: "'Jost', sans-serif",
        fontSize: '.72rem',
        fontWeight: 600,
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        background: isNavy ? 'rgba(223,183,108,0.16)' : 'rgba(255,255,255,0.14)',
        border: isNavy ? '1px solid rgba(223,183,108,0.5)' : '1px solid rgba(232,213,163,0.45)',
        color: isNavy ? '#f3e1b9' : '#fdf8f0',
      }}
    >
      <CalendarPlus size={14} />
      Save to Calendar
    </a>
  );
}
