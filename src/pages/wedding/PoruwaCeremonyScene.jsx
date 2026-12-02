import React, { useEffect, useRef, useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';
import { assetUrl } from '../../utils/assetUrl';

const FLOATING_PETALS = [
  { left: '14%', delay: '0s', dur: '5.2s', color: '#fffdf7' },
  { left: '32%', delay: '1.1s', dur: '4.8s', color: '#fef08a' },
  { left: '52%', delay: '0.5s', dur: '5.5s', color: '#fda4af' },
  { left: '70%', delay: '1.7s', dur: '5.0s', color: '#fffdf7' },
  { left: '84%', delay: '0.9s', dur: '5.3s', color: '#fef08a' },
];

/**
 * Single Luxury Golden-Framed Wedding Event Card with auto-pause when off-screen,
 * soft candlelight loop-seam veil, drifting jasmine petals, and interactive blessing burst.
 */
function CeremonyEventCard({ event, onBless }) {
  const [showerActive, setShowerActive] = useState(false);
  const [seamVeil, setSeamVeil] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play?.().catch(() => {});
        } else {
          el.pause?.();
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleBless = () => {
    setShowerActive(true);
    onBless?.();
    setTimeout(() => setShowerActive(false), 2400);
  };

  const handleTimeUpdate = (e) => {
    const v = e.currentTarget;
    if (!v.duration || !Number.isFinite(v.duration)) return;
    const nearEdge = v.currentTime > v.duration - 0.35 || v.currentTime < 0.22;
    setSeamVeil((prev) => (prev === nearEdge ? prev : nearEdge));
  };

  return (
    <div
      id={`event-${event.id}`}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#c59b38]/65 bg-gradient-to-b from-[#fffaf0] via-[#f8ebd0] to-[#f2dfb9] p-4 text-center shadow-[0_18px_42px_-16px_rgba(92,26,27,0.3)] sm:p-5"
    >
      {/* Focused Event Pill + Time + Short Subtitle */}
      <div className="mb-3.5 text-center" style={{ fontFamily: "'Noto Serif Sinhala', serif" }}>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c59b38]/60 bg-[#5c1a1b] px-4 py-1 text-[11px] font-bold text-[#f7dfa0] shadow-xs">
          <Sparkles size={11} className="text-[#fef08a]" />
          {event.title}
        </span>
        <p className="mt-2 inline-flex w-full items-center justify-center gap-1.5 text-sm font-extrabold text-[#5c1a1b] sm:text-base">
          <Clock size={14} className="text-[#b88923]" />
          {event.time}
        </p>
        <p className="mt-0.5 text-[11px] leading-5 text-[#6b4423]">{event.subtitle}</p>
      </div>

      {/* Ornate Burnished Gold Kandyan Frame Around Video */}
      <button
        type="button"
        onClick={handleBless}
        aria-label={event.prompt}
        className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
      >
        <div
          className="relative overflow-hidden rounded-[20px] p-[5px] shadow-[0_18px_40px_-14px_rgba(59,21,7,0.42)]"
          style={{
            background:
              'linear-gradient(145deg, #e7c873 0%, #a97c1e 48%, #f3d789 100%)',
          }}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[15px] bg-[#2a0c0d] sm:aspect-video">
            <video
              ref={videoRef}
              src={event.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onTimeUpdate={handleTimeUpdate}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Soft Warm Candlelight Loop-Seam Veil */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: seamVeil ? 0.24 : 0,
                background:
                  'radial-gradient(ellipse at 50% 45%, #fff6d6 0%, #d49e38 70%, #5c1a1b 100%)',
              }}
            />

            {/* Subtle Soft Warm Edge Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2c0a0b]/25 via-transparent to-[#2c0a0b]/12"
            />

            {/* Gentle Live Drifting Jasmine Petals */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {FLOATING_PETALS.map((p, idx) => (
                <span
                  key={idx}
                  className="poruwa-vid-petal absolute -top-2 block rounded-full"
                  style={{
                    left: p.left,
                    width: showerActive ? 7 : 4.8,
                    height: showerActive ? 4.5 : 3,
                    backgroundColor: p.color,
                    boxShadow: '0 0 6px rgba(254, 240, 138, 0.72)',
                    animationDelay: p.delay,
                    animationDuration: showerActive ? '2.5s' : p.dur,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Blessing Prompt Pill */}
        <span
          className={`mt-3 inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-[11px] font-bold transition-all ${
            showerActive
              ? 'border-[#c59b38] bg-[#5c1a1b] text-[#fef3c7] shadow-md'
              : 'border-[#c59b38]/50 bg-[#fffdf7]/90 text-[#5c1a1b] group-hover:bg-[#f3e1b9]'
          }`}
          style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
        >
          <Sparkles size={11} className={showerActive ? 'text-[#fef08a]' : 'text-[#b88923]'} />
          {showerActive ? event.blessedToast : event.prompt}
        </span>
      </button>
    </div>
  );
}

/**
 * Complete 4-Event Animated Sri Lankan Wedding Day Timeline Showcase:
 * 1. පෝරුවේ චාරිත්‍ර (poruwa-video.mp4)
 * 2. පහන් දැල්වීම හා මංගල කේක් (cake-video.mp4)
 * 3. මංගල භෝජන සංග්‍රහය (feast-video.mp4)
 * 4. පිටත්ව යාම / Going Away (goingaway-video.mp4)
 */
export default function PoruwaCeremonyScene({
  poruwaTime = 'පෙ.ව. 10.00',
  onBless,
}) {
  const events = [
    {
      id: 'poruwa',
      shortLabel: 'පෝරුව',
      title: 'පෝරුවේ චාරිත්‍ර',
      time: poruwaTime,
      subtitle: 'ආශිර්වාද මැද සුබ මුහුර්තියෙන් පෝරුවට පිවිසීම',
      video: assetUrl('wedding/poruwa-video.mp4'),
      prompt: 'පෝරුව ස්පර්ශ කර මල් වැස්සක් පිරිනමන්න ✿',
      blessedToast: '✦ ජයමංගල ගාථා මධ්‍යයේ මල් වැස්සක් පිරිනැමුණි! ✦',
    },
    {
      id: 'cake',
      shortLabel: 'පහන & කේක්',
      title: 'පහන් දැල්වීම හා මංගල කේක්',
      time: 'පෙ.ව. 11.15',
      subtitle: 'පොල්තෙල් පහන දල්වා මංගල කේක් කැපීමේ සුබ මොහොත',
      video: assetUrl('wedding/cake-video.mp4'),
      prompt: 'පහන ස්පර්ශ කර ආශිර්වාද එක් කරන්න ✦',
      blessedToast: '✦ දිවි මග සදා ආලෝකමත් වේවා! ✦',
    },
    {
      id: 'feast',
      shortLabel: 'භෝජනය',
      title: 'මංගල භෝජන සංග්‍රහය',
      time: 'ප.ව. 12.30',
      subtitle: 'පවුලේ සැම හා හිතමිතුරන් සමඟ මංගල දිවා භෝජනය',
      video: assetUrl('wedding/feast-video.mp4'),
      prompt: 'සුබ පැතුමක් පිරිනමන්න ♥',
      blessedToast: '✦ සතුට සපිරි සුන්දර දිනයක් වේවා! ✦',
    },
    {
      id: 'goingaway',
      shortLabel: 'පිටත්ව යාම',
      title: 'පිටත්ව යාම',
      time: 'ප.ව. 3.30',
      subtitle: 'නව යුග දිවියක ආරම්භයට සැමගේ ආශිර්වාද මැද පිටත්ව යාම',
      video: assetUrl('wedding/goingaway-video.mp4'),
      prompt: 'සුබ ගමන් පතා මල් වැස්සක් පිරිනමන්න ✿',
      blessedToast: '✦ සුබ නව යුග දිවියකට හෘදයාංගම සුබ පැතුම්! ✦',
    },
  ];

  const scrollToEvent = (id) => {
    if (typeof document === 'undefined') return;
    document.getElementById(`event-${id}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <div className="mt-7">
      {/* Compact Wedding Day Quick-Jump Itinerary Strip */}
      <div className="mb-5 text-center" style={{ fontFamily: "'Noto Serif Sinhala', serif" }}>
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#9a6b16]">
          ~ මංගල වැඩසටහන ~
        </p>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
          {events.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => scrollToEvent(ev.id)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#c59b38]/55 bg-[#fffaf0] px-3 py-1 text-[11px] font-bold text-[#5c1a1b] shadow-2xs transition-colors hover:bg-[#5c1a1b] hover:text-[#fef3c7]"
            >
              <span>{ev.shortLabel}</span>
              <span className="opacity-70">· {ev.time}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4 Partitioned Golden Video Event Cards Connected by Ceremonial Gold Stem */}
      <div>
        {events.map((ev, index) => (
          <React.Fragment key={ev.id}>
            <CeremonyEventCard
              event={ev}
              onBless={onBless}
            />
            {index < events.length - 1 && (
              <div className="my-2 flex flex-col items-center" aria-hidden="true">
                <span className="h-4 w-px bg-gradient-to-b from-[#c59b38] to-[#c59b38]/40" />
                <span className="text-[11px] leading-none text-[#b88923]">❖</span>
                <span className="h-4 w-px bg-gradient-to-b from-[#c59b38]/40 to-[#c59b38]" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <style>{`
        @keyframes poruwaVidPetal {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0;
          }
          15% {
            opacity: 0.9;
          }
          80% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(210px) translateX(18px) rotate(140deg);
            opacity: 0;
          }
        }
        .poruwa-vid-petal {
          animation-name: poruwaVidPetal;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
}
