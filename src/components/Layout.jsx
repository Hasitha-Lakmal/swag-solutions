import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Heart,
  Mail,
  MessageCircle,
  Phone,
  ChevronDown,
  Table,
  Layers,
  Sun,
  Sunset,
  CloudRain,
} from 'lucide-react';
import { CONFIG } from '../config';
import { assetUrl } from '../utils/assetUrl';
import { RouteSEO } from './SEO';
import { getRouteMeta } from '../seo/routeMeta';
import PageLoader from './PageLoader';
import { ScrollProgressBar } from './InteractiveUI';
import { SkyMoodProvider } from '../context/SkyMoodContext';
import { useSkyMood } from '../context/useSkyMood';

function NavLink({ to, href, children, className, onClick, onMouseEnter }) {
  if (href) {
    return (
      <Link
        to={{ pathname: '/', hash: href }}
        className={className}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link to={to} className={className} onClick={onClick} onMouseEnter={onMouseEnter}>
      {children}
    </Link>
  );
}

// A short, plain-text description under each free tool. The tools themselves
// are mostly buttons and inputs, so without this Google sees very little text
// on the page and can report it as a "Soft 404".
function ToolAbout({ path }) {
  const meta = getRouteMeta(path);
  if (!meta) return null;
  const name = meta.title.split(' | ')[0];
  const whatsapp = `https://wa.me/${CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi, I want to customize the ${name.split(' – ')[0]} tool for my business.`,
  )}`;
  return (
    <section className="border-t border-slate-200 bg-white px-6 py-12 text-slate-700">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">About this free tool: {name}</h2>
        <p className="mt-3 leading-7">{meta.description}</p>
        <ul className="mt-5 grid gap-2 text-sm leading-6">
          <li>• Free to use. It runs inside your browser, with no tracking and no data storage.</li>
          <li>• Made by Swag Solutions, a software company in Dambulla, Sri Lanka.</li>
          <li>
            • Need it changed for your business workflow, reports, branding, or Sinhala/English documents? We can
            turn it into a tailored system.
          </li>
          {(path === '/tools/excel-pos' || path === '/tools/resto') && (
            <li>
              • For a complete POS with setup, support, inventory and reports, see{' '}
              <Link to="/gpos/" className="font-semibold text-blue-700 hover:underline">
                GPoS
              </Link>
              .
            </li>
          )}
        </ul>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
        >
          Ask on WhatsApp
        </a>
      </div>
    </section>
  );
}

function FooterParticles() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(
        Array.from({ length: 18 }, (_, i) => ({
          id: i,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          size: 2 + Math.random() * 3,
          color: ['#c9a84c', '#e8d5a3', '#6dac6d', '#a8c8a8', '#f0e8c8'][Math.floor(Math.random() * 5)],
          dur: `${6 + Math.random() * 6}s`,
          delay: `${Math.random() * 6}s`,
          tx: (Math.random() - 0.5) * 80,
          ty: (Math.random() - 0.5) * 80,
        })),
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {items.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: '50%',
            boxShadow: `0 0 ${p.size * 2}px ${p.color}aa`,
            animation: `footerParticleDrift ${p.dur} ${p.delay} ease-in-out infinite`,
            opacity: 0,
            ['--tx']: `${p.tx}px`,
            ['--ty']: `${p.ty}px`,
          }}
        />
      ))}
      <style>{`
        @keyframes footerParticleDrift {
          0%   { opacity: 0; transform: translate(0,0) scale(1); }
          20%  { opacity: 0.8; }
          80%  { opacity: 0.4; }
          100% { opacity: 0; transform: translate(var(--tx),var(--ty)) scale(0.3); }
        }
      `}</style>
    </div>
  );
}

function LayoutShell() {
  const { mood } = useSkyMood();
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const [productsOpenKey, setProductsOpenKey] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const dropdownRef = useRef(null);
  const navTrackRef = useRef(null);
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;

  const isMenuOpen = openRouteKey === routeKey;
  const setIsMenuOpen = (open) => setOpenRouteKey(open ? routeKey : null);

  const isProductsOpen = productsOpenKey === routeKey;
  const setIsProductsOpen = (open) => setProductsOpenKey(open ? routeKey : null);

  // GitHub Pages serves pages at /gpos/ (with a slash), so compare without it.
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const isHome = path === '/';
  const isGpos = path === '/gpos';
  const isZenta = path === '/zenta';
  const isWeddingMain = path === '/wedding';
  const isProductRoute = isGpos || isZenta;
  const isSeamlessHeroRoute = isHome || isGpos || isZenta || isWeddingMain;
  const isAppRoute = path === '/tools/resto';
  const isToolPage = location.pathname.startsWith('/tools');
  const isWeddingPage = location.pathname.startsWith('/wedding');
  const whatsappMessage = encodeURIComponent('Hi, I want to know more about Swag Solutions.');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProductsOpenKey(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setProductsOpenKey(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }

    const sectionId = location.hash.slice(1);
    const timer = setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (!section) return;
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  // Fluid sliding hover pill handler
  const moveHoverPill = (e) => {
    const track = navTrackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const targetRect = e.currentTarget.getBoundingClientRect();
    setPillStyle({
      left: targetRect.left - trackRect.left,
      width: targetRect.width,
      opacity: 1,
    });
  };

  const hideHoverPill = () => {
    setPillStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  // Determine active header visual theme (live-synced to Hero sky mood on Home, frosted morning glass on GPoS/Zenta heroes)
  const activeMood = isHome && !scrolled ? mood : isSeamlessHeroRoute && !scrolled ? 'morning' : 'studio';
  const isDarkGlass = activeMood === 'evening' || activeMood === 'drizzle';

  const capsuleStyles = {
    morning:
      'border-white/80 bg-white/62 text-slate-900 shadow-[0_14px_38px_-14px_rgba(30,64,175,0.22)]',
    evening:
      'border-amber-200/30 bg-[#2c2238]/55 text-amber-50 shadow-[0_14px_40px_-14px_rgba(234,88,12,0.35)]',
    drizzle:
      'border-sky-200/25 bg-[#1e2d3f]/62 text-slate-100 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.42)]',
    studio:
      'border-white/90 bg-[#edf2f8]/92 text-slate-900 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.16)]',
  }[activeMood];

  const shimmerGradient = {
    morning: 'from-transparent via-blue-400/60 to-transparent',
    evening: 'from-transparent via-amber-300/75 to-transparent',
    drizzle: 'from-transparent via-sky-300/70 to-transparent',
    studio: 'from-transparent via-blue-500/45 to-transparent',
  }[activeMood];

  const brandAccent = {
    morning: 'text-blue-700',
    evening: 'text-amber-300',
    drizzle: 'text-sky-300',
    studio: 'text-blue-700',
  }[activeMood];

  const ctaStyle = {
    morning:
      'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.5)] hover:brightness-105',
    evening:
      'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-[0_6px_20px_-4px_rgba(245,158,11,0.55)] hover:brightness-105',
    drizzle:
      'bg-gradient-to-r from-sky-400 to-cyan-400 text-slate-950 shadow-[0_6px_20px_-4px_rgba(56,189,248,0.45)] hover:brightness-105',
    studio:
      'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.45)] hover:brightness-105',
  }[activeMood];

  const slidingPillColor = isDarkGlass
    ? 'bg-white/14 border-white/15'
    : 'bg-white/85 border-slate-200/80 shadow-xs';

  const navLinkClass = (active = false) => {
    if (isDarkGlass) {
      return `relative z-10 px-3.5 py-1.5 rounded-full transition-colors duration-300 ${
        active
          ? 'text-white font-bold'
          : 'text-white/80 hover:text-white'
      }`;
    }
    return `relative z-10 px-3.5 py-1.5 rounded-full transition-colors duration-300 ${
      active
        ? 'text-blue-700 font-bold'
        : 'text-slate-700 hover:text-slate-950'
    }`;
  };

  const MoodIcon =
    activeMood === 'evening' ? Sunset : activeMood === 'drizzle' ? CloudRain : Sun;

  return (
    <div className="flex min-h-screen flex-col bg-[#e9eef5] font-sans text-slate-900 selection:bg-blue-500/20 selection:text-blue-950">
      <RouteSEO />
      {!isAppRoute && <ScrollProgressBar />}

      <style>{`
        @keyframes navBeamSlide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }
        .nav-beam {
          animation: navBeamSlide 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .nav-beam { animation: none !important; }
        }
      `}</style>

      {!isAppRoute && (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
          <nav
            className={`pointer-events-auto relative mx-auto max-w-6xl rounded-full border backdrop-blur-xl transition-all duration-[1800ms] ease-in-out ${capsuleStyles}`}
          >
            {/* Subtle Animated Shimmer Beam along top border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] overflow-hidden rounded-full"
            >
              <div
                className={`nav-beam h-full w-1/2 bg-gradient-to-r transition-colors duration-[2500ms] ${shimmerGradient}`}
              />
            </div>

            <div className="flex h-15 items-center justify-between px-4 sm:h-16 sm:px-5">
              {/* Brand Logo + Live Sky Mood Icon */}
              <Link
                to="/"
                className="group flex items-center gap-2.5 text-base font-extrabold tracking-tight sm:text-lg"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 group-hover:scale-105 group-hover:rotate-6 ${
                    isDarkGlass
                      ? 'border-white/25 bg-white/15'
                      : 'border-white bg-white/90 shadow-xs'
                  }`}
                >
                  <img
                    src={assetUrl('logo.png')}
                    alt="Swag Solutions Logo"
                    className="h-6 w-6"
                  />
                </span>
                <span className="flex items-baseline gap-1.5">
                  <span className="transition-colors duration-1000">SWAG</span>
                  <span className={`font-semibold transition-colors duration-1000 ${brandAccent}`}>
                    SOLUTIONS
                  </span>
                </span>
                {isHome && !scrolled && (
                  <span
                    title={`Live sky: ${mood}`}
                    className={`hidden items-center justify-center rounded-full p-1 transition-all duration-1000 sm:inline-flex ${
                      activeMood === 'evening'
                        ? 'bg-amber-400/20 text-amber-300'
                        : activeMood === 'drizzle'
                          ? 'bg-sky-400/20 text-sky-300'
                          : 'bg-blue-500/12 text-blue-600'
                    }`}
                  >
                    <MoodIcon size={13} />
                  </span>
                )}
              </Link>

              {/* Desktop Navigation with Fluid Sliding Hover Pill */}
              <div
                ref={navTrackRef}
                onMouseLeave={hideHoverPill}
                className="relative hidden items-center gap-0.5 text-sm font-semibold md:flex"
              >
                {/* Fluid Sliding Pill Indicator */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 bottom-0 rounded-full border transition-all duration-300 ease-out ${slidingPillColor}`}
                  style={{
                    left: `${pillStyle.left}px`,
                    width: `${pillStyle.width}px`,
                    opacity: pillStyle.opacity,
                  }}
                />

                <NavLink
                  href="#home"
                  isHome={isHome}
                  onMouseEnter={moveHoverPill}
                  className={navLinkClass(isHome && !location.hash)}
                >
                  Home
                </NavLink>

                {/* Products Dropdown (GPoS & Zenta) */}
                <div
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={isProductsOpen}
                    onMouseEnter={moveHoverPill}
                    onClick={() => setIsProductsOpen(!isProductsOpen)}
                    className={`${navLinkClass(isProductRoute || isProductsOpen)} inline-flex cursor-pointer items-center gap-1.5`}
                  >
                    <Layers
                      size={14}
                      className={
                        activeMood === 'evening'
                          ? 'text-amber-300'
                          : activeMood === 'drizzle'
                            ? 'text-sky-300'
                            : 'text-blue-600'
                      }
                    />
                    Products
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Dropdown Panel */}
                  <div
                    className={`absolute left-1/2 top-full w-76 -translate-x-1/2 pt-3 transition-all duration-200 ${
                      isProductsOpen
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-1.5 opacity-0'
                    }`}
                  >
                    <div
                      className={`rounded-2xl border p-2 shadow-2xl backdrop-blur-2xl transition-colors duration-700 ${
                        isDarkGlass
                          ? 'border-white/20 bg-slate-900/90 text-white'
                          : 'surface-3d text-slate-900'
                      }`}
                    >
                      <Link
                        to="/gpos/"
                        onClick={() => setIsProductsOpen(false)}
                        className={`group flex items-start gap-3 rounded-xl p-3 transition-all ${
                          isGpos
                            ? isDarkGlass
                              ? 'bg-emerald-500/20 ring-1 ring-emerald-400/40'
                              : 'bg-emerald-50/90 ring-1 ring-emerald-200'
                            : isDarkGlass
                              ? 'hover:bg-white/10'
                              : 'hover:bg-white/90'
                        }`}
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition-transform group-hover:scale-105">
                          <Table size={18} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold">GPoS</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                isDarkGlass
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              Web POS
                            </span>
                          </div>
                          <p className={`mt-0.5 text-xs leading-5 ${isDarkGlass ? 'text-slate-300' : 'text-slate-500'}`}>
                            Complete web-based POS, inventory &amp; billing for shops.
                          </p>
                        </div>
                      </Link>

                      <Link
                        to="/zenta/"
                        onClick={() => setIsProductsOpen(false)}
                        className={`group mt-1 flex items-start gap-3 rounded-xl p-3 transition-all ${
                          isZenta
                            ? isDarkGlass
                              ? 'bg-blue-500/20 ring-1 ring-blue-400/40'
                              : 'bg-blue-50/90 ring-1 ring-blue-200'
                            : isDarkGlass
                              ? 'hover:bg-white/10'
                              : 'hover:bg-white/90'
                        }`}
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200/70 bg-white p-1.5 shadow-xs transition-transform group-hover:scale-105">
                          <img
                            src={assetUrl('zenta/zenta-icon.png')}
                            alt="Zenta icon"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold">Zenta</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                isDarkGlass
                                  ? 'bg-blue-500/20 text-blue-300'
                                  : 'bg-blue-100 text-blue-700'
                              }`}
                            >
                              Accounts
                            </span>
                          </div>
                          <p className={`mt-0.5 text-xs leading-5 ${isDarkGlass ? 'text-slate-300' : 'text-slate-500'}`}>
                            Windows accounting, cheques &amp; EPF/ETF payroll app.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>

                <NavLink
                  href="#wedding"
                  isHome={isHome}
                  onMouseEnter={moveHoverPill}
                  className={`${navLinkClass(isWeddingPage)} flex items-center gap-1.5`}
                >
                  <Heart size={14} className="animate-heart-pulse text-rose-400" /> Wedding Cards
                </NavLink>
                <NavLink
                  href="#tools"
                  isHome={isHome}
                  onMouseEnter={moveHoverPill}
                  className={navLinkClass(isToolPage)}
                >
                  Free Tools
                </NavLink>
                <NavLink
                  href="#about"
                  isHome={isHome}
                  onMouseEnter={moveHoverPill}
                  className={navLinkClass(location.hash === '#about')}
                >
                  About
                </NavLink>
                <NavLink
                  href="#contact"
                  isHome={isHome}
                  onMouseEnter={moveHoverPill}
                  className={navLinkClass(location.hash === '#contact')}
                >
                  Contact
                </NavLink>
              </div>

              {/* Right CTA + Mobile Menu Button */}
              <div className="flex items-center gap-2">
                <NavLink
                  href="#contact"
                  isHome={isHome}
                  className={`btn-shine hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all duration-700 hover:-translate-y-0.5 sm:text-sm md:inline-flex ${ctaStyle}`}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="pulse-ring-dot absolute inset-0 rounded-full bg-emerald-300 text-emerald-300" />
                    <span className="relative h-2 w-2 rounded-full bg-emerald-300" />
                  </span>
                  Let&apos;s Talk
                </NavLink>

                <button
                  type="button"
                  aria-label="Toggle navigation menu"
                  className={`rounded-full border p-2 transition-colors md:hidden ${
                    isDarkGlass
                      ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                      : 'border-slate-300/70 bg-white/80 text-slate-800 hover:bg-white'
                  }`}
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </nav>

          {/* Floating Mobile Drawer */}
          <div
            className={`pointer-events-auto mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl transition-all duration-300 ease-out md:hidden ${
              isMenuOpen ? 'max-h-[540px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
            }`}
          >
            <div
              className={`rounded-3xl border px-5 py-5 shadow-2xl backdrop-blur-2xl ${
                isDarkGlass
                  ? 'border-white/20 bg-slate-900/92 text-white'
                  : 'border-white/90 bg-[#edf2f8]/95 text-slate-900'
              }`}
            >
              <div className="flex flex-col gap-2 text-center font-semibold">
                <NavLink href="#home" isHome={isHome} className={navLinkClass(isHome && !location.hash)} onClick={() => setIsMenuOpen(false)}>
                  Home
                </NavLink>

                {/* Mobile Products Group */}
                <div
                  className={`my-1 rounded-2xl border p-2.5 text-left ${
                    isDarkGlass
                      ? 'border-white/15 bg-white/8'
                      : 'border-slate-300/60 bg-white/70'
                  }`}
                >
                  <p className={`px-2 text-[10px] font-bold uppercase tracking-[0.2em] ${isDarkGlass ? 'text-slate-300' : 'text-slate-500'}`}>
                    Products
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <Link
                      to="/gpos/"
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-2 rounded-xl border p-2.5 text-xs font-bold transition-colors ${
                        isGpos
                          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-700'
                          : isDarkGlass
                            ? 'border-white/15 bg-white/10 text-white'
                            : 'border-slate-200 bg-white text-slate-800'
                      }`}
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white">
                        <Table size={14} />
                      </span>
                      GPoS POS
                    </Link>
                    <Link
                      to="/zenta/"
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-2 rounded-xl border p-2.5 text-xs font-bold transition-colors ${
                        isZenta
                          ? 'border-blue-400 bg-blue-500/20 text-blue-700'
                          : isDarkGlass
                            ? 'border-white/15 bg-white/10 text-white'
                            : 'border-slate-200 bg-white text-slate-800'
                      }`}
                    >
                      <img
                        src={assetUrl('zenta/zenta-icon.png')}
                        alt="Zenta"
                        className="h-7 w-7 rounded-lg object-contain"
                      />
                      Zenta
                    </Link>
                  </div>
                </div>

                <NavLink
                  href="#wedding"
                  isHome={isHome}
                  className={`${navLinkClass(isWeddingPage)} flex items-center justify-center gap-2`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Heart size={15} className="animate-heart-pulse text-rose-400" /> Wedding Cards
                </NavLink>
                <NavLink href="#tools" isHome={isHome} className={navLinkClass(isToolPage)} onClick={() => setIsMenuOpen(false)}>
                  Free Tools
                </NavLink>
                <NavLink href="#about" isHome={isHome} className={navLinkClass(location.hash === '#about')} onClick={() => setIsMenuOpen(false)}>
                  About
                </NavLink>
                <NavLink href="#contact" isHome={isHome} className={navLinkClass(location.hash === '#contact')} onClick={() => setIsMenuOpen(false)}>
                  Contact
                </NavLink>
                <a
                  href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${ctaStyle}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <MessageCircle size={16} />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* On Home, GPoS & Zenta pages, coastal sky hero flows seamlessly behind the floating navbar */}
      <main className={`flex-1 ${isAppRoute || isSeamlessHeroRoute ? '' : 'pt-24'}`}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
        {isToolPage && <ToolAbout path={path} />}
      </main>

      {/* Floating Tactile 3D WhatsApp Pill */}
      {!isAppRoute && !isWeddingPage && (
        <a
          href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="surface-3d group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-bold text-slate-900 backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm">
            <span className="pulse-ring-dot absolute inset-0 rounded-full text-emerald-400" />
            <MessageCircle size={17} className="relative z-10" />
          </span>
          <span className="hidden pr-1 sm:inline">WhatsApp</span>
        </a>
      )}

      {!isAppRoute && (
        isToolPage ? (
          /* ── Free Tools Footer (Original Utility-oriented & Dark Theme) ── */
          <footer className="mt-auto border-t border-slate-900 bg-slate-950 px-6 py-12 text-slate-300">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
              <div className="text-center md:text-left">
                <h3 className="flex items-center justify-center gap-2 text-lg font-bold tracking-tight text-white md:justify-start">
                  <span className="text-blue-500">⚙️</span> SWAG <span className="font-medium text-blue-400">Free Utilities</span>
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500">
                  Secure, private, and client-side calculators &amp; tools for daily use. No tracking, no data storage. Everything runs inside your browser.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold">
                <Link to="/" className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 transition-colors hover:border-slate-700 hover:text-white">
                  Home Page
                </Link>
                <Link to="/gpos/" className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-emerald-500 transition-colors hover:border-slate-700 hover:text-emerald-400">
                  GPoS System
                </Link>
                <Link to="/wedding/" className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-rose-500 transition-colors hover:border-slate-700 hover:text-rose-400">
                  Wedding Cards
                </Link>
                <a href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow-md shadow-blue-500/10 transition-colors hover:bg-blue-500">
                  Let&apos;s Talk
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-900/60 pt-6 text-center text-[11px] tracking-wider text-slate-600 sm:flex-row md:text-left">
              <div>
                &copy; {new Date().getFullYear()} Swag Solutions. All rights reserved.
              </div>
              <div className="flex items-center gap-4">
                <a href={`mailto:${CONFIG.contact.email}`} className="transition-colors hover:text-slate-400">
                  {CONFIG.contact.email}
                </a>
                <span>•</span>
                <a href={`tel:${CONFIG.contact.phoneDial}`} className="transition-colors hover:text-slate-400">
                  {CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </footer>
        ) : (
          /* ── Original Elegant Style Footer with Seamless Coastal Wave Transition ── */
          <div className="mt-auto">
            {isSeamlessHeroRoute && (
              <div
                aria-hidden="true"
                className="pointer-events-none relative -mb-px w-full overflow-hidden bg-[#dfe9f4] leading-none"
              >
                <svg
                  viewBox="0 0 1440 84"
                  preserveAspectRatio="none"
                  className="block h-12 w-full sm:h-16"
                >
                  <path
                    d="M0 36 Q260 6 520 38 T1040 32 T1440 38 L1440 84 L0 84 Z"
                    fill="#0f2540"
                    fillOpacity="0.28"
                  />
                  <path
                    d="M0 48 Q320 18 640 50 T1280 42 T1440 48 L1440 84 L0 84 Z"
                    fill="#020617"
                  />
                  <path
                    d="M0 48 Q320 18 640 50 T1280 42 T1440 48"
                    fill="none"
                    stroke="#c9a84c"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            )}
            <footer
              className={`relative overflow-hidden bg-slate-950 px-6 py-10 text-white ${
                isSeamlessHeroRoute ? '' : 'border-t border-slate-900'
              }`}
            >
              <FooterParticles />
              <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mb-8 flex flex-col items-center justify-between gap-6 md:flex-row">
                  <div className="text-center md:text-left">
                    <h2 className="mb-1.5 text-base font-extrabold uppercase tracking-wide text-white sm:text-lg">
                      SWAG <span className="font-semibold text-[#c9a84c]">SOLUTIONS</span>
                    </h2>
                    <p className="font-sans text-xs font-light tracking-wide text-slate-400">
                      Premium Digital Wedding Cards &amp; Software Solutions
                    </p>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-6 text-xs font-medium tracking-wide text-slate-300 sm:flex-row">
                    <a href={`mailto:${CONFIG.contact.email}`} className="flex items-center gap-2 transition-colors duration-300 hover:text-[#c9a84c]">
                      <Mail size={14} className="text-[#c9a84c]" /> {CONFIG.contact.email}
                    </a>
                    <a href={`tel:${CONFIG.contact.phoneDial}`} className="flex items-center gap-2 transition-colors duration-300 hover:text-[#c9a84c]">
                      <Phone size={14} className="text-[#c9a84c]" /> {CONFIG.contact.phoneDisplay}
                    </a>
                    <a href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors duration-300 hover:text-[#c9a84c]">
                      <MessageCircle size={14} className="text-[#c9a84c]" /> WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-900/60 pt-6 text-[11px] font-light tracking-wide text-slate-600 sm:flex-row">
                  <span>&copy; {new Date().getFullYear()} Swag Solutions · Dambulla, Sri Lanka. All rights reserved.</span>
                  <span className="hidden text-slate-700 sm:inline">Crafted with care.</span>
                </div>
              </div>
            </footer>
          </div>
        )
      )}
    </div>
  );
}

export default function Layout() {
  return (
    <SkyMoodProvider>
      <LayoutShell />
    </SkyMoodProvider>
  );
}
