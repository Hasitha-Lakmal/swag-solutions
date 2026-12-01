import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../../components/SEO';
import { CONFIG } from '../../config';
import { assetUrl } from '../../utils/assetUrl';
import { cardsPrefix, isCardsSite } from '../../utils/site';
import { CoastalHeroBackdrop } from '../../components/CoastalDecor';
import {
  AddToCalendarButton,
  BlessingShowerWidget,
  CelebrationBurstCanvas,
  TwinRingsReveal,
} from './WeddingInteractiveKit';
import {
  CalendarDays,
  CheckCircle2,
  Copy,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

const LOGO_IMG = assetUrl('logo.png');
const COUPLE_VIDEO = assetUrl('wedding/couple-video.mp4');
const HOTEL_IMG = assetUrl('wedding/hotel.jpeg');

const defaultDetails = {
  bride: 'Sachini',
  groom: 'Tharindu',
  guest: 'Dear Guest',
  date: '15',
  month: 'November 2026',
  day: 'Sunday',
  time: '9:00 AM – 4:00 PM',
  poruwa: '10:00 AM',
  venue: 'Covanro Sigiriya',
  location: 'Sigiriya, Sri Lanka',
  phone: '076 541 1703',
};

const customHighlights = [
  'Any color theme, fonts & layout style',
  'Your couple video, pre-shoot photos & music',
  'Personalized guest name links for WhatsApp',
  'Interactive Twin Rings reveal & blessing shower',
  'Live countdown, calendar invite & Google map',
  'Custom wording in English, Sinhala or Tamil',
];

function getParam(params, key) {
  return params.get(key)?.trim() || defaultDetails[key];
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function LiveCountdown({ targetDate }) {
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
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-2 border-t border-white/10 bg-[#0b1b30] px-5 py-5 text-center">
      {[
        ['d', 'Days'],
        ['h', 'Hours'],
        ['m', 'Min'],
        ['s', 'Sec'],
      ].map(([k, lbl]) => (
        <div key={lbl}>
          <span className="block font-serif text-2xl font-bold leading-none text-white tabular-nums">
            {t[k]}
          </span>
          <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#e8d5a3]">
            {lbl}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function WeddingSelectPage() {
  const location = useLocation();
  const [revealOpen, setRevealOpen] = useState(true);
  const [revealKey, setRevealKey] = useState(0);
  const [burstTick, setBurstTick] = useState(0);
  const [copied, setCopied] = useState(false);

  const details = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return {
      bride: getParam(params, 'bride'),
      groom: getParam(params, 'groom'),
      guest: getParam(params, 'guest'),
      date: getParam(params, 'date'),
      month: getParam(params, 'month'),
      day: getParam(params, 'day'),
      time: getParam(params, 'time'),
      poruwa: getParam(params, 'poruwa'),
      venue: getParam(params, 'venue'),
      location: getParam(params, 'location'),
      phone: getParam(params, 'phone'),
    };
  }, [location.search]);

  const [guestName, setGuestName] = useState(
    details.guest === 'Dear Guest' ? '' : details.guest,
  );
  const currentGuest = guestName.trim() || details.guest;

  const baseOrigin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://swagsolutions.lk/';
  const routeSegment = isCardsSite ? '' : cardsPrefix;
  const shareLink = `${baseOrigin}#${routeSegment || '/'}?guest=${encodeURIComponent(
    currentGuest,
  )}&bride=${encodeURIComponent(details.bride)}&groom=${encodeURIComponent(details.groom)}`;

  const copyLink = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    await navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const requestMessage = encodeURIComponent(
    'Hi, I saw the wedding invitation sample and would like to customize one for our wedding.',
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#e8eff7] text-[#0f2540]">
      <SEO
        title="Custom Digital Wedding Invitation Sample"
        description="Interactive digital wedding invitation sample by Swag Solutions — featuring couple video animation, Interlocking Twin Rings reveal, blessing shower, live countdown, map and full customization."
        keywords="digital wedding invitation sri lanka, online wedding card, custom wedding webpage, swag solutions wedding"
      />

      <CelebrationBurstCanvas burstTick={burstTick} theme="navy" />
      <TwinRingsReveal
        key={revealKey}
        open={revealOpen}
        bride={details.bride}
        groom={details.groom}
        guest={currentGuest}
        theme="navy"
        onUnlocked={() => {
          setBurstTick((t) => t + 1);
          setRevealOpen(false);
        }}
      />

      {/* Serene Coastal Sky Backdrop */}
      <div className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
        <CoastalHeroBackdrop tone="blue" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          {/* Brand Pill when opened directly on cards.swagsolutions.lk */}
          {isCardsSite && (
            <div className="mb-8 flex justify-center">
              <a
                href="https://swagsolutions.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="sea-glass inline-flex items-center gap-3 rounded-full py-2 pl-2.5 pr-4 text-xs font-bold text-[#0f2540] transition-transform hover:-translate-y-0.5"
              >
                <img src={LOGO_IMG} alt="Swag Solutions" className="h-7 w-7 rounded-full" />
                <span>SWAG Solutions</span>
                <ExternalLink size={12} className="text-blue-600" />
              </a>
            </div>
          )}

          {/* Clean Page Intro */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="sea-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Heart size={13} className="animate-heart-pulse text-rose-500" />
              Live Wedding Invitation Sample
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] sm:text-5xl">
              Crafted uniquely around your love story.
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-600">
              This is only a sample preview. Every color, layout, couple video, photo, wording,
              and interactive touch is fully customized the way you imagine.
            </p>
          </div>

          {/* Clean 2-Column Layout: Interactive Sample Card + Customization Panel */}
          <div className="grid items-start gap-10 lg:grid-cols-[min(460px,100%)_1fr]">
            {/* ── LEFT: THE LIVE WEDDING INVITATION CARD ── */}
            <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-[28px] border border-white/90 bg-[#fffef9] shadow-[0_28px_70px_-20px_rgba(15,37,64,0.28)]">
              {/* Couple Video Animation Hero */}
              <div className="relative h-[380px] overflow-hidden bg-[#0f2540]">
                <video
                  src={COUPLE_VIDEO}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                  style={{ objectPosition: 'center 28%' }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#fffef9] via-transparent to-[#0f2540]/45" />
                <div className="absolute inset-x-0 top-5 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.42em] text-[#f3e1b9] drop-shadow">
                    Wedding Invitation
                  </p>
                </div>
              </div>

              {/* Couple Names */}
              <div className="px-7 pb-4 pt-2 text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.42em] text-[#c9a84c]">
                  The Wedding of
                </p>
                <p className="mt-2 font-serif text-4xl italic leading-tight text-[#0f2540]">
                  {details.bride}
                </p>
                <div className="my-2 flex items-center justify-center gap-3">
                  <span className="h-px w-10 bg-[#dfb76c]/55" />
                  <span className="font-serif text-xl italic text-[#c9a84c]">&amp;</span>
                  <span className="h-px w-10 bg-[#dfb76c]/55" />
                </div>
                <p className="font-serif text-4xl italic leading-tight text-[#0f2540]">
                  {details.groom}
                </p>
              </div>

              {/* Personalized Guest Greeting */}
              <div className="mx-6 my-5 rounded-2xl border border-[#dfb76c]/45 bg-gradient-to-br from-[#0f2540] to-[#163458] px-5 py-5 text-center text-white shadow-md">
                <p className="text-[9px] font-bold uppercase tracking-[0.38em] text-[#dfb76c]">
                  You are cordially invited
                </p>
                <p className="mt-1.5 font-serif text-2xl italic text-[#fffef9]">
                  {currentGuest}
                </p>
                <p className="mt-2 text-xs leading-6 text-[#e8d5a3]/90">
                  Together with our families, we joyfully invite you to celebrate the beginning of our forever.
                </p>
              </div>

              {/* Save the Date + Live Countdown + Add to Calendar */}
              <div className="mx-6 mb-6 overflow-hidden rounded-2xl border border-[#dfb76c]/30">
                <div className="bg-gradient-to-br from-[#0f2540] to-[#1a3a63] px-6 py-6 text-center text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.42em] text-[#e8d5a3]">
                    Save the Date
                  </p>
                  <p className="mt-1 font-serif text-6xl font-bold leading-none">{details.date}</p>
                  <p className="mt-1 font-serif text-xl italic text-[#dfb76c]">{details.month}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-300">
                    {details.day}
                  </p>
                  <AddToCalendarButton
                    bride={details.bride}
                    groom={details.groom}
                    venue={details.venue}
                    location={details.location}
                    date={details.date}
                    month={details.month}
                    theme="navy"
                  />
                </div>
                <LiveCountdown targetDate={`${details.month} ${details.date} 09:00:00`} />
              </div>

              {/* Event Details */}
              <div className="space-y-4 px-7 pb-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f2540] text-[#dfb76c]">
                    <CalendarDays size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b98a2f]">
                      Ceremony Time
                    </p>
                    <p className="text-sm font-bold text-[#0f2540]">{details.time}</p>
                    <p className="text-xs text-slate-500">Poruwa Ceremony at {details.poruwa}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f2540] text-[#dfb76c]">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b98a2f]">
                      Venue
                    </p>
                    <p className="text-sm font-bold text-[#0f2540]">{details.venue}</p>
                    <p className="text-xs text-slate-500">{details.location}</p>
                  </div>
                </div>
              </div>

              {/* Venue Image & Map */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={HOTEL_IMG}
                  alt={details.venue}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2540]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-3 text-center text-white">
                  <p className="font-serif text-xl italic">{details.venue}</p>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#e8d5a3]">
                    {details.location}
                  </p>
                </div>
              </div>

              <iframe
                title="Wedding Venue Map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(details.venue)}&output=embed`}
                className="block h-44 w-full border-0"
                loading="lazy"
              />

              {/* Interactive Blessing & Petal Shower */}
              <div className="pt-6">
                <BlessingShowerWidget
                  bride={details.bride}
                  groom={details.groom}
                  theme="navy"
                  onBurst={() => setBurstTick((t) => t + 1)}
                />
              </div>

              {/* RSVP Contact Strip */}
              <div className="bg-[#0f2540] px-6 py-5 text-center text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-[#dfb76c]">
                  Kindly RSVP
                </p>
                <a
                  href={`tel:${details.phone.replace(/\s/g, '')}`}
                  className="mt-2 inline-flex items-center gap-2.5 font-serif text-lg text-[#fffef9] transition-colors hover:text-[#dfb76c]"
                >
                  <Phone size={16} className="text-[#dfb76c]" />
                  {details.phone}
                </a>
                <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-slate-400">
                  Crafted with ❤️ by{' '}
                  <a
                    href="https://swagsolutions.lk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#dfb76c] hover:underline"
                  >
                    Swag Solutions
                  </a>
                </p>
              </div>
            </div>

            {/* ── RIGHT: CLEAN SEA-GLASS CUSTOMIZATION PANEL ── */}
            <aside className="sea-glass sticky top-28 space-y-6 rounded-3xl p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700">
                  <Sparkles size={13} /> Fully Customizable Sample
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRevealKey((k) => k + 1);
                    setRevealOpen(true);
                  }}
                  className="btn-3d-soft inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0f2540]"
                >
                  <RotateCcw size={13} />
                  Replay Ring Reveal
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0f2540] sm:text-3xl">
                  This is just a sample — we design it your way.
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Want a different color palette, floral or minimal theme, your own couple video,
                  pre-shoot gallery, Sinhala/English wording, or custom RSVP? Tell us your vision
                  and we will craft a private webpage tailored exclusively for your big day.
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {customHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/80 bg-white/60 p-3 text-xs font-semibold text-slate-700"
                  >
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Try Guest Name Personalization Live */}
              <div className="rounded-2xl border border-white/85 bg-white/65 p-5">
                <p className="text-sm font-bold text-[#0f2540]">Try guest name personalization</p>
                <p className="mt-1 text-xs text-slate-500">
                  Type a guest&apos;s name below — the invitation card updates live so you can send a personal link to each guest.
                </p>
                <input
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Kasun & Nethmi"
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={copyLink}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0f2540] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
                  >
                    <Copy size={13} />
                    {copied ? 'Link Copied ✓' : 'Copy Guest Link'}
                  </button>
                </div>
              </div>

              {/* Request Custom Page CTA */}
              <div className="pt-1">
                <a
                  href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${requestMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-blue btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
                >
                  <MessageCircle size={17} />
                  Request Your Custom Wedding Page
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
