import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CONFIG } from '../../config';
import { assetUrl } from '../../utils/assetUrl';
import { cardsPrefix, isCardsSite } from '../../utils/site';
import { CelebrationBurstCanvas } from './WeddingInteractiveKit';
import MagulParakkuwaGame from './MagulParakkuwaGame';
import BulathAthaCoupleScene from './BulathAthaCoupleScene';
import KandyanPeraheraStrip from './KandyanPeraheraStrip';
import PoruwaCeremonyScene from './PoruwaCeremonyScene';
import {
  ArrowLeft,
  CalendarPlus,
  Copy,
  ExternalLink,
  Gamepad2,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  X,
} from 'lucide-react';

const HOTEL_IMG = assetUrl('wedding/hotel.jpeg');

const FONT_DISPLAY = "'Abhaya Libre', 'Noto Serif Sinhala', serif";
const FONT_SINHALA = "'Noto Serif Sinhala', 'Abhaya Libre', serif";

const defaultDetails = {
  bride: 'සචිනි',
  groom: 'තරිඳු',
  guest: 'හිතවත් අමුත්තා',
  date: '15',
  month: '2026 නොවැම්බර්',
  monthEn: 'November 2026',
  day: 'ඉරිදා',
  time: 'පෙ.ව. 9.00 – ප.ව. 4.00',
  poruwa: 'පෙ.ව. 10.00',
  venue: 'Covanro Sigiriya',
  location: 'සීගිරිය, ශ්‍රී ලංකාව',
  phone: '076 541 1703',
};

const SINHALA_BLESSINGS = [
  'සුබ මංගලම්! ✦',
  'දිවි ගමන සුබ වේවා! ♥',
  'සතුට සපිරි යුග දිවියක්! ✿',
];

function getParam(params, key) {
  return params.get(key)?.trim() || defaultDetails[key];
}

function pad(n) {
  return String(n).padStart(2, '0');
}

/* ── Traditional Sri Lankan Kandyan SVG Ornaments ── */
function KandyanCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 84 84"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-14 w-14 sm:h-16 sm:w-16 ${className}`}
    >
      <path
        d="M4 80V22C4 12.0589 12.0589 4 22 4H80"
        stroke="#c59b38"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 68V26C12 18.268 18.268 12 26 12H68"
        stroke="#c59b38"
        strokeOpacity="0.5"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 16C25 16 31 20 34 27C27 25 22 27 20 34C17 27 16 21 16 16Z"
        fill="#c59b38"
        fillOpacity="0.28"
        stroke="#c59b38"
        strokeWidth="1.1"
      />
      <circle cx="22" cy="22" r="2.6" fill="#5c1a1b" stroke="#c59b38" strokeWidth="1" />
      <path
        d="M38 14C44 10 51 11 55 15M14 38C10 44 11 51 15 55"
        stroke="#c59b38"
        strokeOpacity="0.7"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LotusCrest({ compact = false }) {
  return (
    <svg
      viewBox="0 0 220 56"
      fill="none"
      aria-hidden="true"
      className={compact ? 'mx-auto h-8 w-36' : 'mx-auto h-11 w-48 sm:h-12 sm:w-56'}
    >
      <path
        d="M110 8C116 17 118 26 110 38C102 26 104 17 110 8Z"
        fill="#5c1a1b"
        stroke="#c59b38"
        strokeWidth="1.3"
      />
      <path
        d="M110 38C98 35 90 26 91 16C100 19 106 27 110 38Z"
        fill="#c59b38"
        fillOpacity="0.28"
        stroke="#c59b38"
        strokeWidth="1.2"
      />
      <path
        d="M110 38C122 35 130 26 129 16C120 19 114 27 110 38Z"
        fill="#c59b38"
        fillOpacity="0.28"
        stroke="#c59b38"
        strokeWidth="1.2"
      />
      <path
        d="M110 39C94 40 82 35 77 27C88 26 99 30 110 39Z"
        stroke="#c59b38"
        strokeWidth="1.1"
      />
      <path
        d="M110 39C126 40 138 35 143 27C132 26 121 30 110 39Z"
        stroke="#c59b38"
        strokeWidth="1.1"
      />
      <path
        d="M72 34C58 34 50 26 38 26C28 26 22 32 14 32"
        stroke="#c59b38"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M148 34C162 34 170 26 182 26C192 26 198 32 206 32"
        stroke="#c59b38"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="110" cy="45" r="2.5" fill="#c59b38" />
      <circle cx="62" cy="30" r="1.8" fill="#c59b38" />
      <circle cx="158" cy="30" r="1.8" fill="#c59b38" />
    </svg>
  );
}

/* ── Traditional Sri Lankan Kandyan Header Mandala & Top Arch Ornament ── */
function RoyalHeaderOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft Warm Golden Radial Glow Behind Masthead & Couple Names */}
      <div
        className="absolute left-1/2 top-44 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,168,67,0.22) 0%, rgba(197,155,56,0.09) 46%, transparent 72%)',
        }}
      />

      {/* Slowly Rotating Kandyan Lotus Mandala (සඳකඩපහණ / නෙළුම් මණ්ඩලය) Watermark */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        className="royal-mandala-spin absolute left-1/2 top-[245px] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-[0.17] sm:h-[410px] sm:w-[410px]"
      >
        <circle cx="180" cy="180" r="168" stroke="#b88923" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="180" cy="180" r="154" stroke="#8a5d17" strokeWidth="1.4" />
        <circle cx="180" cy="180" r="126" stroke="#c59b38" strokeWidth="1" />
        <circle cx="180" cy="180" r="92" stroke="#b88923" strokeWidth="1.1" strokeDasharray="3 5" />
        <circle cx="180" cy="180" r="56" stroke="#8a5d17" strokeWidth="1" />
        {/* 16 Outer Pala-Pethi Lotus Petals */}
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={`o-${i}`}
            d="M180 26 Q192 52 180 68 Q168 52 180 26 Z"
            stroke="#9a6b16"
            strokeWidth="1.1"
            fill="#dfb758"
            fillOpacity="0.16"
            transform={`rotate(${i * 22.5} 180 180)`}
          />
        ))}
        {/* 12 Inner Nelum Petals */}
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={`i-${i}`}
            d="M180 66 Q193 96 180 124 Q167 96 180 66 Z"
            stroke="#7c1d20"
            strokeOpacity="0.65"
            strokeWidth="1"
            fill="#c59b38"
            fillOpacity="0.12"
            transform={`rotate(${i * 30} 180 180)`}
          />
        ))}
        {/* 8 Center Petals */}
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={`c-${i}`}
            d="M180 128 Q188 152 180 172 Q172 152 180 128 Z"
            fill="#b88923"
            fillOpacity="0.22"
            transform={`rotate(${i * 45} 180 180)`}
          />
        ))}
      </svg>

      {/* Ornate Kandyan Top Scalloped Arch Valance & Hanging Jasmine Tassels */}
      <svg
        viewBox="0 0 600 120"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-3 top-3 h-24 w-[calc(100%-24px)] sm:h-28"
      >
        <path
          d="M28 18 Q150 48 300 18 Q450 48 572 18"
          stroke="#c59b38"
          strokeOpacity="0.6"
          strokeWidth="1.4"
        />
        <path
          d="M42 22 Q156 54 300 24 Q444 54 558 22"
          stroke="#c59b38"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        {/* Subtle Left & Right Hanging Pearl-Gold Tassels */}
        {[64, 96, 504, 536].map((tx, idx) => {
          const len = idx === 0 || idx === 3 ? 74 : 52;
          return (
            <g key={tx}>
              <line
                x1={tx}
                y1={28}
                x2={tx}
                y2={len}
                stroke="#c59b38"
                strokeOpacity="0.55"
                strokeWidth="1.1"
                strokeDasharray="2 3.5"
              />
              <circle cx={tx} cy={len + 4} r="3" fill="#c59b38" fillOpacity="0.5" />
              <circle cx={tx} cy={len + 4} r="1.4" fill="#5c1a1b" fillOpacity="0.65" />
            </g>
          );
        })}
      </svg>

      <style>{`
        @keyframes royalMandalaSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .royal-mandala-spin {
          animation: royalMandalaSpin 95s linear infinite;
        }
      `}</style>
    </div>
  );
}

function LiyaWelaFlourish({ flip = false }) {
  return (
    <svg
      viewBox="0 0 76 24"
      fill="none"
      aria-hidden="true"
      className={`h-5 w-14 shrink-0 sm:w-18 ${flip ? '-scale-x-100' : ''}`}
    >
      <path
        d="M74 12 C56 12 48 4 32 6 C20 8 14 16 4 12"
        stroke="#c59b38"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M46 8 C40 2 30 2 24 8 C30 11 39 11 46 8 Z"
        fill="#c59b38"
        fillOpacity="0.24"
        stroke="#c59b38"
        strokeWidth="0.9"
      />
      <circle cx="14" cy="12" r="2" fill="#5c1a1b" fillOpacity="0.65" />
      <circle cx="62" cy="12" r="1.8" fill="#c59b38" />
    </svg>
  );
}

const FALLING_MANDALAS = [
  { left: '2%', size: 42, opacity: 0.3, dur: '28s', delay: '-2s', sway: '14px' },
  { left: '90%', size: 32, opacity: 0.28, dur: '24s', delay: '-7s', sway: '-14px' },
  { left: '7%', size: 22, opacity: 0.26, dur: '21s', delay: '-13s', sway: '10px' },
  { left: '84%', size: 48, opacity: 0.24, dur: '32s', delay: '-18s', sway: '-16px' },
  { left: '22%', size: 20, opacity: 0.2, dur: '26s', delay: '-5s', sway: '12px' },
  { left: '74%', size: 26, opacity: 0.21, dur: '27s', delay: '-21s', sway: '-12px' },
  { left: '3%', size: 34, opacity: 0.27, dur: '30s', delay: '-15s', sway: '12px' },
  { left: '92%', size: 22, opacity: 0.26, dur: '22s', delay: '-10s', sway: '-10px' },
];

/**
 * Balanced, gently spinning & falling Kandyan Lotus Mandala blossoms
 * drifting down from the Wedding Itinerary section to the bottom of the card.
 */
function FallingMandalaBlossoms() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {FALLING_MANDALAS.map((m, idx) => (
        <div
          key={idx}
          className="mandala-fall-item absolute -top-16"
          style={{
            left: m.left,
            width: m.size,
            height: m.size,
            opacity: m.opacity,
            animationDuration: m.dur,
            animationDelay: m.delay,
            '--mandala-sway': m.sway,
          }}
        >
          <svg viewBox="0 0 80 80" fill="none" className="h-full w-full">
            <circle cx="40" cy="40" r="35" stroke="#b88923" strokeWidth="1.3" strokeDasharray="3 3" />
            <circle cx="40" cy="40" r="27" stroke="#9a6b16" strokeWidth="1" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path
                key={i}
                d="M40 8 Q45 20 40 28 Q35 20 40 8 Z"
                fill="#dfb758"
                fillOpacity="0.34"
                stroke="#9a6b16"
                strokeWidth="0.9"
                transform={`rotate(${i * 30} 40 40)`}
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <path
                key={`c-${i}`}
                d="M40 24 Q43 32 40 37 Q37 32 40 24 Z"
                fill="#7c1d20"
                fillOpacity="0.45"
                transform={`rotate(${i * 45} 40 40)`}
              />
            ))}
            <circle cx="40" cy="40" r="4.5" fill="#c59b38" stroke="#5c1a1b" strokeWidth="0.9" />
          </svg>
        </div>
      ))}

      <style>{`
        @keyframes mandalaFallSpin {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          25% {
            transform: translate3d(var(--mandala-sway), 620px, 0) rotate(135deg);
          }
          50% {
            transform: translate3d(0, 1240px, 0) rotate(270deg);
          }
          75% {
            transform: translate3d(calc(var(--mandala-sway) * -0.8), 1860px, 0) rotate(405deg);
          }
          100% {
            transform: translate3d(0, 2480px, 0) rotate(540deg);
          }
        }
        .mandala-fall-item {
          animation-name: mandalaFallSpin;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
}

function GoldDivider({ symbol = '❖' }) {
  return (
    <div className="my-7 flex items-center justify-center gap-3.5" aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c59b38]/65 to-[#c59b38]" />
      <span className="text-sm text-[#b88923]">{symbol}</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c59b38]/65 to-[#c59b38]" />
    </div>
  );
}

/**
 * Full-Screen First-Page Opening Gate:
 * 1) Welcome View: Animated Kandyan couple holding a glowing "බුලත් අත" —
 *    touching the betel leaf warmly welcomes the guest into the invitation.
 *    Also features a clean button "මඟුල් පරක්කුව විසඳා දොරටුව විවෘත කරන්න".
 * 2) Game View (only on click): Playable wooden "මඟුල් පරක්කුව" puzzle.
 */
function MagulParakkuwaOpeningGate({
  open,
  bride,
  groom,
  guest,
  initialStep = 'welcome',
  initialMode = 'quick',
  onUnlocked,
  onBurst,
}) {
  const [step, setStep] = useState(initialStep);
  const [accepted, setAccepted] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const handleAcceptBulath = () => {
    if (accepted || closing) return;
    setAccepted(true);
    onBurst?.();
    setTimeout(() => setClosing(true), 880);
    setTimeout(() => onUnlocked?.(), 1480);
  };

  const handleSolved = () => {
    onBurst?.();
    setTimeout(() => setClosing(true), 1050);
    setTimeout(() => onUnlocked?.(), 1700);
  };

  const handleDirectEnter = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => onUnlocked?.(), 420);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ශ්‍රී සුබ මංගල ආරාධනාව විවෘත කරන්න"
      className="fixed inset-0 z-[120] overflow-y-auto px-4 py-5 sm:py-6"
      style={{
        background:
          'radial-gradient(ellipse at 50% 12%, #fffcf4 0%, #f8edd6 52%, #ebd7b3 100%)',
        opacity: closing ? 0 : 1,
        transform: closing ? 'scale(1.03)' : 'scale(1)',
        transition: 'opacity 600ms ease, transform 600ms ease',
      }}
    >
      {/* Subtle Handmade Parchment Dot Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(140, 95, 18, 0.1) 1px, transparent 1px), radial-gradient(rgba(92, 26, 27, 0.05) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px',
        }}
      />

      {/* Subtle Ornate Gold Frame Around Viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3 rounded-2xl border border-[#c59b38]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 rounded-[14px] border border-[#c59b38]/28"
      />
      <KandyanCorner className="fixed left-3.5 top-3.5 opacity-85" />
      <KandyanCorner className="fixed right-3.5 top-3.5 -scale-x-100 opacity-85" />
      <KandyanCorner className="fixed bottom-3.5 left-3.5 -scale-y-100 opacity-85" />
      <KandyanCorner className="fixed bottom-3.5 right-3.5 -scale-x-100 -scale-y-100 opacity-85" />

      <div className="relative z-10 mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center text-center">
        <LotusCrest compact />

        <p
          className="mt-1 text-[11px] font-bold tracking-[0.24em] text-[#9a6b16]"
          style={{ fontFamily: FONT_SINHALA }}
        >
          ~ ශ්‍රී සුබ මංගල ආරාධනාව ~
        </p>

        {/* Grand Sinhala Akuru Couple Title on First Screen */}
        <h1
          className="mt-1 text-3xl font-extrabold leading-tight text-[#5c1a1b] sm:text-4xl"
          style={{
            fontFamily: FONT_DISPLAY,
            textShadow: '0 2px 0 rgba(255,252,244,0.9), 0 6px 18px rgba(92,26,27,0.14)',
          }}
        >
          {bride}{' '}
          <span className="text-2xl font-bold text-[#b88923] sm:text-3xl">සහ</span>{' '}
          {groom}
        </h1>

        <p
          className="mt-1 text-xs font-semibold text-[#6b4423]"
          style={{ fontFamily: FONT_SINHALA }}
        >
          {guest} වෙත ආදරයෙන්...
        </p>

        {step === 'welcome' ? (
          <>
            {/* Animated Sri Lankan Couple Holding Glowing "බුලත් අත" */}
            <div className="mt-1 w-full">
              <BulathAthaCoupleScene accepted={accepted} onAccept={handleAcceptBulath} />
            </div>

            {/* Authentic Animated SVG Kandyan Perahera Troupe */}
            <div className="mt-3.5 w-full max-w-[600px]">
              <KandyanPeraheraStrip variant="parchment" />
            </div>

            {/* Optional Divider + "මඟුල් පරක්කුව" Game Launch Button */}
            <div className="mt-3.5 w-full max-w-[360px]">
              <div className="mb-2.5 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c59b38]/60" />
                <span
                  className="text-[11px] font-bold text-[#9a6b16]"
                  style={{ fontFamily: FONT_SINHALA }}
                >
                  ✦ හෝ ✦
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c59b38]/60" />
              </div>

              <button
                type="button"
                onClick={() => setStep('game')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#c59b38]/80 bg-[#fffdf7]/90 px-5 py-2.5 text-xs font-bold text-[#5c1a1b] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#5c1a1b] hover:bg-[#5c1a1b] hover:text-[#fef3c7]"
                style={{ fontFamily: FONT_SINHALA }}
              >
                <Gamepad2 size={15} className="shrink-0 text-[#b88923]" />
                මඟුල් පරක්කුව විසඳා ආරාධනය පිළිගන්න
              </button>
            </div>
          </>
        ) : (
          <>
            <p
              className="mt-1 text-xs font-bold text-[#9a6b16]"
              style={{ fontFamily: FONT_SINHALA }}
            >
              මඟුල් පරක්කුව විසඳා ආරාධනය පිළිගන්න
            </p>

            {/* Playable Carved Teakwood Magul Parakkuwa Puzzle Box */}
            <div className="mt-3 w-full">
              <MagulParakkuwaGame
                brideLabel={bride}
                groomLabel={groom}
                compact
                darkSurface={false}
                initialMode={initialMode}
                onWin={handleSolved}
              />
            </div>

            {/* Back to Couple Welcome OR Direct Open */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setStep('welcome')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#c59b38]/65 bg-[#fffdf7]/90 px-3.5 py-1.5 text-[11px] font-bold text-[#5c1a1b] transition-colors hover:bg-[#f3e1b9]"
                style={{ fontFamily: FONT_SINHALA }}
              >
                <ArrowLeft size={12} />
                ආපසු
              </button>
              <button
                type="button"
                onClick={handleDirectEnter}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#c59b38]/65 bg-[#5c1a1b] px-4 py-1.5 text-[11px] font-bold text-[#fef3c7] transition-colors hover:bg-[#752223]"
                style={{ fontFamily: FONT_SINHALA }}
              >
                සාමාන්‍ය විදිහට ආරාධනාව විවෘත කරන්න →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SinhalaCountdown({ targetDate }) {
  const [t, setT] = useState({ d: '42', h: '14', m: '30', s: '00' });

  useEffect(() => {
    const parsed = new Date(targetDate).getTime();
    const target =
      !Number.isNaN(parsed) && parsed > Date.now()
        ? parsed
        : Date.now() + 42 * 86400000 + 14 * 3600000;

    const tick = () => {
      const dist = Math.max(0, target - Date.now());
      setT({
        d: pad(Math.floor(dist / 86400000)),
        h: pad(Math.floor((dist / 3600000) % 24)),
        m: pad(Math.floor((dist / 60000) % 60)),
        s: pad(Math.floor((dist / 1000) % 60)),
      });
    };

    const initId = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(initId);
      clearInterval(id);
    };
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-2 border-t border-[#c59b38]/25 bg-[#3e1112]/80 px-4 py-4 text-center">
      {[
        ['d', 'දින'],
        ['h', 'පැය'],
        ['m', 'මිනිත්තු'],
        ['s', 'තත්පර'],
      ].map(([k, lbl]) => (
        <div key={lbl}>
          <span
            className="block text-2xl font-bold leading-none text-[#fef3c7] tabular-nums sm:text-3xl"
            style={{ fontFamily: FONT_DISPLAY }}
          >
            {t[k]}
          </span>
          <span
            className="mt-1.5 block text-[11px] font-semibold text-[#e6c473]"
            style={{ fontFamily: FONT_SINHALA }}
          >
            {lbl}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function WeddingSelectPage() {
  const location = useLocation();
  const [gateOpen, setGateOpen] = useState(true);
  const [gateKey, setGateKey] = useState(0);
  const [gateStep, setGateStep] = useState('welcome');
  const [gateMode, setGateMode] = useState('quick');
  const [burstTick, setBurstTick] = useState(0);
  const [blessingCount, setBlessingCount] = useState(32);
  const [floatingWish, setFloatingWish] = useState(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const details = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return {
      bride: getParam(params, 'bride'),
      groom: getParam(params, 'groom'),
      guest: getParam(params, 'guest'),
      date: getParam(params, 'date'),
      month: getParam(params, 'month'),
      monthEn: defaultDetails.monthEn,
      day: getParam(params, 'day'),
      time: getParam(params, 'time'),
      poruwa: getParam(params, 'poruwa'),
      venue: getParam(params, 'venue'),
      location: getParam(params, 'location'),
      phone: getParam(params, 'phone'),
    };
  }, [location.search]);

  const [guestDraft, setGuestDraft] = useState(
    details.guest === defaultDetails.guest ? '' : details.guest,
  );
  const currentGuest = guestDraft.trim() || details.guest;

  useEffect(() => {
    if (!floatingWish) return;
    const id = setTimeout(() => setFloatingWish(null), 2600);
    return () => clearTimeout(id);
  }, [floatingWish]);

  const triggerBurst = () => setBurstTick((t) => t + 1);

  const replayGame = (mode = 'quick') => {
    setGateStep('game');
    setGateMode(mode);
    setGateKey((k) => k + 1);
    setGateOpen(true);
  };

  const sendBlessing = (text) => {
    setBlessingCount((c) => c + 1);
    setFloatingWish({ id: Date.now(), text });
    triggerBurst();
  };

  const buildShareLink = () => {
    const base =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : isCardsSite
          ? 'https://cards.swagsolutions.lk/'
          : 'https://swagsolutions.lk/';
    const routeSegment = isCardsSite ? '' : cardsPrefix;
    return `${base}#${routeSegment || '/'}?guest=${encodeURIComponent(
      currentGuest,
    )}&bride=${encodeURIComponent(details.bride)}&groom=${encodeURIComponent(details.groom)}`;
  };

  const copyGuestLink = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    await navigator.clipboard.writeText(buildShareLink());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Google Calendar link
  const parsedDate = new Date(`${details.monthEn} ${details.date} 09:00:00`);
  const validDate = !Number.isNaN(parsedDate.getTime())
    ? parsedDate
    : new Date('2026-11-15T09:00:00');
  const cy = validDate.getFullYear();
  const cm = pad(validDate.getMonth() + 1);
  const cd = pad(validDate.getDate());
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${details.bride} සහ ${details.groom} — මංගල උත්සවය`,
  )}&dates=${cy}${cm}${cd}T033000Z/${cy}${cm}${cd}T103000Z&details=${encodeURIComponent(
    `${details.bride} සහ ${details.groom} ගේ සුබ මංගල උත්සවය — ${details.venue}`,
  )}&location=${encodeURIComponent(`${details.venue}, ${details.location}`)}`;

  const requestMessage = encodeURIComponent(
    'Hi Swag Solutions, මම ඔයාලගේ සිංහල අකුරු + මඟුල් පරක්කුව wedding invitation sample එක බැලුවා. අපේ විවාහයටත් custom wedding card එකක් හදාගන්න කැමතියි.',
  );

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden pb-16 ${
        isCardsSite ? 'pt-6 sm:pt-10' : 'pt-24 sm:pt-28'
      }`}
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, #fcf6e8 0%, #f3e6cc 48%, #ead7b5 100%)',
        color: '#3b1507',
      }}
    >
      <SEO
        title="ශ්‍රී සුබ මංගල ආරාධනාව | සිංහල Digital Wedding Invitation"
        description="සාම්ප්‍රදායික සිංහල අකුරු කලාව, මඟුල් පරක්කුව ප්‍රහේලිකා ක්‍රීඩාව සහ යුවලගේ වීඩියෝ සජීවීකරණය සමඟ නිර්මාණය කළ ඩිජිටල් මංගල ආරාධනා පත්‍රය — Swag Solutions."
        keywords="sinhala wedding invitation sri lanka, magul parakkuwa game, digital wedding card sri lanka, swag solutions"
      />

      <CelebrationBurstCanvas burstTick={burstTick} theme="sinhala" />

      {/* ═══════════════ FIRST PAGE OPENING GATE: "මඟුල් පරක්කුව" ═══════════════ */}
      <MagulParakkuwaOpeningGate
        key={gateKey}
        open={gateOpen}
        bride={details.bride}
        groom={details.groom}
        guest={currentGuest}
        initialStep={gateStep}
        initialMode={gateMode}
        onBurst={triggerBurst}
        onUnlocked={() => setGateOpen(false)}
      />

      {/* Subtle Warm Handmade Parchment Ambient Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(140, 95, 18, 0.1) 1px, transparent 1px), radial-gradient(rgba(92, 26, 27, 0.06) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px',
        }}
      />

      {/* ═══════════════ THE ROYAL SINHALA PARCHMENT INVITATION ═══════════════ */}
      <main className="relative z-10 mx-auto max-w-[640px] px-4 sm:px-6">
        <article
          className="relative overflow-hidden rounded-[28px] shadow-[0_32px_90px_-24px_rgba(59,21,7,0.34)]"
          style={{
            background:
              'linear-gradient(180deg, #fffcf4 0%, #fbf3e1 42%, #f8edd6 100%)',
            border: '1.5px solid rgba(197, 155, 56, 0.72)',
          }}
        >
          {/* Inner Delicate Double Gold Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#c59b38]/40"
          />

          {/* Kandyan Liya-Pata Four Corners */}
          <KandyanCorner className="absolute left-3.5 top-3.5" />
          <KandyanCorner className="absolute right-3.5 top-3.5 -scale-x-100" />
          <KandyanCorner className="absolute bottom-3.5 left-3.5 -scale-y-100" />
          <KandyanCorner className="absolute bottom-3.5 right-3.5 -scale-x-100 -scale-y-100" />

          {/* ── 1. OPENING SINHALA AKURU CALLIGRAPHY HERO ── */}
          <header className="relative px-6 pb-6 pt-12 text-center sm:px-12 sm:pt-14">
            <RoyalHeaderOrnaments />

            <div className="relative z-10">
              {/* Top Lotus Crest Flanked by Miniature Ira (Sun) & Handa (Moon) */}
              <div className="flex items-center justify-center gap-3">
                <span className="text-base text-[#b88923]/80" aria-hidden="true">☀</span>
                <LotusCrest />
                <span className="text-base text-[#b88923]/80" aria-hidden="true">☽</span>
              </div>

              <p
                className="mt-1.5 text-xs font-bold tracking-[0.24em] text-[#9a6b16] sm:text-sm"
                style={{ fontFamily: FONT_SINHALA }}
              >
                ~ ශ්‍රී සුබ මංගලම් ~
              </p>

              {/* Grand Sinhala Akuru Masthead */}
              <h2
                className="mt-2.5 text-4xl font-extrabold leading-[1.18] tracking-tight text-[#5c1a1b] sm:text-[3.35rem]"
                style={{
                  fontFamily: FONT_DISPLAY,
                  textShadow: '0 2px 0 rgba(255,252,244,0.95), 0 6px 20px rgba(92,26,27,0.16)',
                }}
              >
                මංගල ආරාධනාව
              </h2>

              <p
                className="mx-auto mt-2.5 max-w-md text-xs leading-7 text-[#6b4423] sm:text-sm"
                style={{ fontFamily: FONT_SINHALA }}
              >
                සෙනෙහසින් බැඳෙන ජීවිත දෙකක සුන්දර ආරම්භය සමරන්නට ඔබ සැමට ආදරයෙන් කෙරෙන සුබ ආරාධනාවයි.
              </p>

              {/* Ornate Couple Names in Sinhala Akuru Calligraphy with Liya-Wela Flourishes */}
              <div className="my-5 py-2">
                <div className="flex items-center justify-center gap-2 sm:gap-4">
                  <LiyaWelaFlourish />
                  <p
                    className="text-5xl font-extrabold leading-tight text-[#431112] sm:text-6xl"
                    style={{
                      fontFamily: FONT_DISPLAY,
                      textShadow: '0 3px 16px rgba(197,155,56,0.28)',
                    }}
                  >
                    {details.bride}
                  </p>
                  <LiyaWelaFlourish flip />
                </div>

                <div className="my-2 flex items-center justify-center gap-3.5">
                  <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#c59b38]" />
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c59b38]/80 bg-[#5c1a1b] text-xs font-bold text-[#f7dfa0] shadow-sm"
                    style={{ fontFamily: FONT_SINHALA }}
                  >
                    සහ
                  </span>
                  <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#c59b38]" />
                </div>

                <div className="flex items-center justify-center gap-2 sm:gap-4">
                  <LiyaWelaFlourish />
                  <p
                    className="text-5xl font-extrabold leading-tight text-[#431112] sm:text-6xl"
                    style={{
                      fontFamily: FONT_DISPLAY,
                      textShadow: '0 3px 16px rgba(197,155,56,0.28)',
                    }}
                  >
                    {details.groom}
                  </p>
                  <LiyaWelaFlourish flip />
                </div>
              </div>

              {/* Personalized Guest Scroll Ribbon */}
              <div
                className="mx-auto max-w-md rounded-2xl border border-[#c59b38]/65 bg-gradient-to-r from-[#5c1a1b] via-[#6e1f21] to-[#5c1a1b] px-5 py-4 text-[#fef6e4] shadow-[0_14px_32px_-12px_rgba(92,26,27,0.5)]"
                style={{ fontFamily: FONT_SINHALA }}
              >
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#e6c473]">
                  ආදරණීය ආරාධනය
                </p>
                <p
                  className="mt-1 text-xl font-bold text-[#fffcf4] sm:text-2xl"
                  style={{ fontFamily: FONT_DISPLAY }}
                >
                  {currentGuest} වෙත
                </p>
                <p className="mt-1.5 text-xs leading-6 text-[#f5e6c8]/90">
                  අප දෙමාපියන්ගේ ආශිර්වාදය මැද පැවැත්වෙන අපගේ විවාහ මංගල උත්සවයට පවුලේ සැම සමඟ
                  සහභාගී වන මෙන් හෘදයාංගමව ආරාධනා කරමු.
                </p>
              </div>
            </div>
          </header>

          {/* ── 2. AUSPICIOUS DATE, LIVE COUNTDOWN, PORUWA & VENUE ── */}
          <section className="relative px-6 pb-8 sm:px-10">
            <KandyanPeraheraStrip variant="parchment" className="my-4" />

            <div className="mt-4 text-center">
              <p
                className="text-xs font-bold tracking-[0.2em] text-[#9a6b16]"
                style={{ fontFamily: FONT_SINHALA }}
              >
                සුබ නැකත හා විස්තර
              </p>
              <h2
                className="mt-1.5 text-3xl font-extrabold text-[#5c1a1b] sm:text-4xl"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                සුබ මුහුර්තිය
              </h2>
            </div>

            {/* Royal Maroon Calendar & Live Countdown Box */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#c59b38]/65 shadow-[0_18px_42px_-16px_rgba(92,26,27,0.45)]">
              <div
                className="px-6 py-7 text-center text-[#fffcf4]"
                style={{
                  background:
                    'linear-gradient(145deg, #5c1a1b 0%, #441112 65%, #5c1a1b 100%)',
                }}
              >
                <p
                  className="text-xs font-semibold tracking-[0.24em] text-[#e6c473]"
                  style={{ fontFamily: FONT_SINHALA }}
                >
                  සුබ දිනය
                </p>
                <p
                  className="mt-1 text-6xl font-extrabold leading-none text-[#fef3c7] sm:text-7xl"
                  style={{ fontFamily: FONT_DISPLAY }}
                >
                  {details.date}
                </p>
                <p
                  className="mt-2 text-lg font-bold text-[#f3d27a] sm:text-xl"
                  style={{ fontFamily: FONT_SINHALA }}
                >
                  {details.month} · {details.day}
                </p>

                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#f3d27a]/60 bg-[#f3d27a]/15 px-5 py-2 text-xs font-bold text-[#fef3c7] transition-colors hover:bg-[#f3d27a]/25"
                  style={{ fontFamily: FONT_SINHALA }}
                >
                  <CalendarPlus size={14} className="text-[#f3d27a]" />
                  දින දර්ශනයට එක් කරන්න
                </a>
              </div>

              <SinhalaCountdown targetDate={`${details.monthEn} ${details.date} 09:00:00`} />
            </div>
          </section>

          {/* ── LOWER CEREMONY BODY WITH GENTLY FALLING SPINNING MANDALA BLOSSOMS ── */}
          <div className="relative overflow-hidden">
            <FallingMandalaBlossoms />

            <section className="relative z-10 px-6 pb-8 sm:px-10">
              {/* Unified 4-Event Ceremony Timeline (Poruwa, Cake, Feast, Going Away) */}
              <PoruwaCeremonyScene
                bride={details.bride}
                groom={details.groom}
                poruwaTime={details.poruwa}
                onBless={triggerBurst}
              />

              {/* Clean Venue & Map Partition */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#c59b38]/55 bg-[#fffaf0] shadow-md">
              <div
                className="flex items-center justify-between border-b border-[#c59b38]/30 bg-gradient-to-r from-[#fbf1da] via-[#fffaf0] to-[#fbf1da] px-4 py-2.5"
                style={{ fontFamily: FONT_SINHALA }}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5c1a1b]">
                  <MapPin size={14} className="text-[#b88923]" />
                  මංගල ශාලාව සහ මග පෙන්වීම
                </span>
                <span className="text-[11px] font-semibold text-[#8a5d17]">{details.location}</span>
              </div>
              <div className="relative h-44 overflow-hidden">
                <img
                  src={HOTEL_IMG}
                  alt={details.venue}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3b1507]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-3 flex items-end justify-between px-4 text-[#fffcf4]">
                  <div>
                    <p
                      className="text-lg font-bold leading-tight"
                      style={{ fontFamily: FONT_DISPLAY }}
                    >
                      {details.venue}
                    </p>
                    <p className="text-[11px] text-[#f3d27a]" style={{ fontFamily: FONT_SINHALA }}>
                      {details.location}
                    </p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      details.venue,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#f3d27a]/60 bg-[#3b1507]/75 px-3 py-1 text-[11px] font-bold text-[#fef3c7] backdrop-blur-xs hover:bg-[#5c1a1b]"
                    style={{ fontFamily: FONT_SINHALA }}
                  >
                    මග පෙන්වීම <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <iframe
                title="Wedding Venue Map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(details.venue)}&output=embed`}
                className="block h-44 w-full border-0"
                loading="lazy"
              />
            </div>
          </section>

          {/* ── 3. REPLAY "මඟුල් පරක්කුව" CULTURAL CHALLENGE CARD ── */}
          <section className="relative px-6 pb-8 sm:px-10">
            <GoldDivider symbol="❖" />

            <div
              className="rounded-2xl border border-[#c59b38]/60 px-5 py-6 text-center text-[#fef6e4] shadow-[0_18px_40px_-16px_rgba(59,21,7,0.45)]"
              style={{
                background:
                  'linear-gradient(155deg, #4b240e 0%, #311407 60%, #4b240e 100%)',
                fontFamily: FONT_SINHALA,
              }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f3d27a]/45 bg-[#f3d27a]/12 px-3.5 py-1 text-[11px] font-bold text-[#f7dfa0]">
                <Gamepad2 size={13} />
                සාම්ප්‍රදායික විවාහ ක්‍රීඩාව
              </span>
              <h2
                className="mt-2 text-2xl font-extrabold text-[#fff9eb] sm:text-3xl"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                මඟුල් පරක්කුව නැවත ක්‍රීඩා කරන්න
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-6 text-[#f5e6c8]/85">
                ඉස්සර කාලේ මඟුල් ගෙදර මනාලයාගේ ඉවසීම හා බුද්ධිය පරීක්ෂා කළ ලී ප්‍රහේලිකාවේ{' '}
                <strong className="text-[#f7dfa0]">සැබෑ අභියෝගය (Classic)</strong> දැන් උත්සාහ කර
                බලන්න!
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => replayGame('quick')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f3d27a]/65 bg-[#c59b38] px-5 py-2 text-xs font-bold text-[#2b0f06] shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  පහසු (Quick) ක්‍රීඩා කරන්න
                </button>
                <button
                  type="button"
                  onClick={() => replayGame('classic')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f3d27a]/55 bg-[#fffcf4]/10 px-5 py-2 text-xs font-bold text-[#fef3c7] transition-colors hover:bg-[#c59b38]/25"
                >
                  සැබෑ අභියෝගය (Classic)
                </button>
              </div>
            </div>
          </section>

          {/* ── 4. SINHALA BLESSING SHOWER ── */}
          <section className="relative px-6 pb-8 sm:px-10">
            <GoldDivider symbol="✿" />

            <div
              className="rounded-2xl border border-[#c59b38]/55 bg-gradient-to-b from-[#fffaf0] to-[#f4e5c5] px-5 py-6 text-center shadow-inner"
              style={{ fontFamily: FONT_SINHALA }}
            >
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9a6b16]">
                ඔබේ ආශිර්වාදය
              </p>
              <h2
                className="mt-1 text-2xl font-extrabold text-[#5c1a1b] sm:text-3xl"
                style={{ fontFamily: FONT_DISPLAY }}
              >
                {details.bride} සහ {details.groom} ට සුබ පතන්න
              </h2>
              <p className="mt-1 text-xs text-[#6b4423]">
                හෘදයාංගම සුබ පැතුම් {blessingCount}ක් පිරිනමා ඇත
              </p>

              <button
                type="button"
                onClick={() =>
                  sendBlessing(SINHALA_BLESSINGS[blessingCount % SINHALA_BLESSINGS.length])
                }
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e6c473] bg-[#5c1a1b] px-6 py-2.5 text-xs font-bold text-[#fef3c7] shadow-md transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                <Heart size={14} className="fill-[#f3d27a] text-[#f3d27a]" />
                සුබ පැතුම් පිරිනමන්න
              </button>

              <div className="mt-3.5 flex flex-wrap justify-center gap-2">
                {SINHALA_BLESSINGS.map((msg) => (
                  <button
                    key={msg}
                    type="button"
                    onClick={() => sendBlessing(msg)}
                    className="cursor-pointer rounded-full border border-[#c59b38]/45 bg-[#fffdf7] px-3.5 py-1 text-xs font-semibold text-[#5c1a1b] transition-colors hover:bg-[#f3e2bc]"
                  >
                    {msg}
                  </button>
                ))}
              </div>

              {floatingWish && (
                <p
                  key={floatingWish.id}
                  className="mt-3.5 text-base font-bold text-[#7c2d12]"
                  style={{ fontFamily: FONT_DISPLAY }}
                >
                  ✦ {floatingWish.text} ✦
                </p>
              )}
            </div>
          </section>
          </div>

          {/* ── 5. ROYAL MAROON RSVP FOOTER ── */}
          <footer
            className="relative px-6 py-8 text-center text-[#fef6e4]"
            style={{
              background:
                'linear-gradient(150deg, #5c1a1b 0%, #3d0f10 60%, #521617 100%)',
              borderTop: '1.5px solid rgba(197, 155, 56, 0.55)',
            }}
          >
            <p
              className="text-xs font-semibold tracking-[0.2em] text-[#e6c473]"
              style={{ fontFamily: FONT_SINHALA }}
            >
              ඔබේ පැමිණීම දන්වන්න (RSVP)
            </p>
            <a
              href={`tel:${details.phone.replace(/\s/g, '')}`}
              className="mt-2.5 inline-flex items-center gap-2.5 rounded-full border border-[#c59b38]/55 bg-[#fffcf4]/10 px-6 py-2.5 text-lg font-bold text-[#fffcf4] transition-colors hover:bg-[#c59b38]/25"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              <Phone size={16} className="text-[#f3d27a]" />
              {details.phone}
            </a>
            <p
              className="mt-4 text-xs text-[#f5e6c8]/80"
              style={{ fontFamily: FONT_SINHALA }}
            >
              ඔබගේ පැමිණීම අපට ඉමහත් සතුටකි ♥
            </p>
          </footer>
        </article>

        {/* ── DISCREET SAMPLE / CUSTOMIZE STRIP BELOW THE REAL INVITATION ── */}
        <div
          className="mt-7 rounded-2xl border border-[#c59b38]/40 bg-[#fffaf0]/75 px-5 py-4 text-center backdrop-blur-xs"
          style={{ fontFamily: FONT_SINHALA }}
        >
          <p className="text-xs leading-6 text-[#5c3618]">
            මෙය ආදර්ශ නිර්මාණයකි — ඔබේ විවාහයටත් ඔබ කැමති ඕනෑම සිංහල/ඉංග්‍රීසි විලාසිතාවකින්, වීඩියෝ,
            ඡායාරූප සහ ක්‍රීඩා සමඟ සම්පූර්ණයෙන්ම අභිරුචිකරණය (Customize) කර දෙනු ලැබේ.
          </p>
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setCustomizerOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c59b38]/60 bg-[#fffdf7] px-4 py-2 text-xs font-bold text-[#5c1a1b] transition-colors hover:bg-[#f5e7c9]"
            >
              <SlidersHorizontal size={13} />
              අමුත්තන්ගේ නම අත්හදා බලන්න
            </button>
            <a
              href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${requestMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#5c1a1b] px-5 py-2 text-xs font-bold text-[#fef3c7] shadow-sm transition-colors hover:bg-[#752223]"
            >
              <MessageCircle size={13} />
              ඔබේ ආරාධනාව සකසා ගන්න
            </a>
          </div>
          <p className="mt-3 text-[11px] text-[#8a653c]">
            නිර්මාණය —{' '}
            <a
              href="https://swagsolutions.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#5c1a1b] underline-offset-2 hover:underline"
            >
              Swag Solutions
            </a>
          </p>
        </div>
      </main>

      {/* ── OPTIONAL GUEST NAME PERSONALIZATION MODAL ── */}
      {customizerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="අමුත්තන්ගේ නම අත්හදා බලන්න"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#230b06]/65 p-4 backdrop-blur-xs"
          onClick={() => setCustomizerOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-[#c59b38]/70 bg-[#fffaf0] p-6 text-left shadow-2xl"
            style={{ fontFamily: FONT_SINHALA }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCustomizerOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f3e3be] text-[#5c1a1b] hover:bg-[#e8d19e]"
            >
              <X size={15} />
            </button>

            <p className="text-[11px] font-bold tracking-[0.16em] text-[#9a6b16]">
              පෞද්ගලික ආරාධනා සබැඳිය
            </p>
            <h3
              className="mt-1 text-2xl font-extrabold text-[#5c1a1b]"
              style={{ fontFamily: FONT_DISPLAY }}
            >
              අමුත්තන්ගේ නම වෙනස් කර බලන්න
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#6b4423]">
              පහත අමුත්තාගේ නම ටයිප් කළ විට ආරාධනා පත්‍රයේ නම සජීවීව වෙනස් වේ. එක් එක් අමුත්තාට
              වෙනම WhatsApp ලින්ක් එකක් යැවිය හැක.
            </p>

            <input
              value={guestDraft}
              onChange={(e) => setGuestDraft(e.target.value)}
              placeholder="උදා: කසුන් සහ නෙත්මි"
              className="mt-4 w-full rounded-xl border border-[#c59b38]/60 bg-white px-4 py-2.5 text-sm text-[#3b1507] outline-none focus:border-[#5c1a1b] focus:ring-2 focus:ring-[#c59b38]/30"
            />

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={copyGuestLink}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#5c1a1b] px-5 py-2.5 text-xs font-bold text-[#fef3c7] hover:bg-[#752223]"
              >
                <Copy size={13} />
                {copied ? 'ලින්ක් එක Copy විය ✓' : 'Guest Link එක Copy කරන්න'}
              </button>
              <button
                type="button"
                onClick={() => setCustomizerOpen(false)}
                className="inline-flex cursor-pointer items-center rounded-full border border-[#c59b38]/55 bg-[#f7ebd1] px-4 py-2.5 text-xs font-bold text-[#5c1a1b]"
              >
                ආරාධනාව බලන්න
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
