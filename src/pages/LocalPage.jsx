import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Calculator,
  CheckCircle2,
  Clock,
  Code,
  Download,
  Film,
  Gamepad2,
  Globe,
  Headset,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ReceiptText,
  ShieldCheck,
  Store,
  Table,
  Type,
  Users,
  Utensils,
} from 'lucide-react';
import { CONFIG } from '../config';
import SchemaMarkup from '../components/SchemaMarkup';
import { CoastalHeroBackdrop, CoastalWaveDivider } from '../components/CoastalDecor';
import { Reveal, SpotlightCard } from '../components/InteractiveUI';
import { assetUrl } from '../utils/assetUrl';
import { SITE_URL, canonicalUrl, normalizePath, routeMeta } from '../seo/routeMeta';
import { SERVICE_AREAS, localPages } from './local/localPages';

const ICONS = {
  boxes: Boxes,
  calculator: Calculator,
  chart: BarChart3,
  clock: Clock,
  code: Code,
  film: Film,
  gamepad: Gamepad2,
  globe: Globe,
  headset: Headset,
  heart: Heart,
  map: MapPin,
  receipt: ReceiptText,
  shield: ShieldCheck,
  store: Store,
  table: Table,
  type: Type,
  users: Users,
  utensils: Utensils,
};

const TONES = {
  blue: {
    chip: 'text-blue-700',
    gradient: 'text-gradient-blue',
    iconBox: 'bg-blue-600/10 text-blue-700 group-hover:bg-blue-600 group-hover:text-white',
    check: 'text-blue-600',
    spotlight: 'rgba(59, 130, 246, 0.1)',
    link: 'text-blue-700 hover:text-blue-800',
  },
  emerald: {
    chip: 'text-teal-800',
    gradient: 'text-gradient-emerald',
    iconBox: 'bg-teal-600/12 text-teal-700 group-hover:bg-teal-600 group-hover:text-white',
    check: 'text-teal-600',
    spotlight: 'rgba(13, 148, 136, 0.11)',
    link: 'text-teal-700 hover:text-teal-800',
  },
};

function buildSchema(path, page) {
  const url = canonicalUrl(path);
  const meta = routeMeta[path];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: meta.title,
        description: meta.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'Service',
        name: page.badge,
        serviceType: page.badge,
        url,
        description: page.intro,
        provider: {
          '@type': 'LocalBusiness',
          '@id': `${SITE_URL}/#organization`,
          name: 'Swag Solutions',
          url: `${SITE_URL}/`,
          telephone: CONFIG.contact.phoneDial,
          email: CONFIG.contact.email,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Dambulla',
            addressRegion: 'Central Province',
            addressCountry: 'LK',
          },
        },
        areaServed: SERVICE_AREAS.map((name) =>
          name === 'All of Sri Lanka' ? { '@type': 'Country', name: 'Sri Lanka' } : { '@type': 'City', name },
        ),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };
}

function SectionChip({ children, tone }) {
  return (
    <span
      className={`sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${tone.chip}`}
    >
      {children}
    </span>
  );
}

export default function LocalPage() {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);
  const page = localPages[path];
  if (!page) return null;

  const tone = TONES[page.tone] || TONES.blue;
  const whatsappLink = `https://wa.me/${CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(page.whatsappText)}`;
  const relatedLinks = page.related.map((to) => ({ to, label: localPages[to].badge }));

  return (
    <div className="bg-[#e8eff7] text-[#0f2540]">
      <SchemaMarkup schema={buildSchema(path, page)} />

      {/* ──────────────────── HERO ──────────────────── */}
      <section className="relative overflow-hidden px-6 pb-28 pt-32 text-[#0f2540]">
        <CoastalHeroBackdrop tone={page.tone} />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <div
              className={`sea-glass animate-hero-enter mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${tone.chip}`}
            >
              <MapPin size={15} />
              {page.badge}
            </div>
            <h1
              className="animate-hero-enter text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl"
              style={{ animationDelay: '90ms' }}
            >
              {page.heading}{' '}
              <span className={`${tone.gradient} bg-clip-text text-transparent`}>{page.headingHighlight}</span>
            </h1>
            <p
              className="animate-hero-enter mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
              style={{ animationDelay: '180ms' }}
            >
              {page.intro}
            </p>
            <div
              className="animate-hero-enter mt-9 flex flex-col gap-3.5 sm:flex-row"
              style={{ animationDelay: '280ms' }}
            >
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-emerald btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white"
              >
                WhatsApp us
                <MessageCircle size={18} />
              </a>
              {page.showBrochure ? (
                <a
                  href={assetUrl('gpos-brochure.pdf')}
                  download
                  className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-[#0f2540] hover:text-teal-800"
                >
                  Download GPoS PDF
                  <Download size={18} />
                </a>
              ) : (
                <a
                  href={`tel:${CONFIG.contact.phoneDial}`}
                  className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-[#0f2540] hover:text-blue-700"
                >
                  <Phone size={18} />
                  {CONFIG.contact.phoneDisplay}
                </a>
              )}
            </div>
          </div>

          <div className="animate-hero-enter" style={{ animationDelay: '340ms' }}>
            <SpotlightCard tilt maxTilt={3} spotlightColor={tone.spotlight} className="sea-glass rounded-3xl p-7">
              <p className={`text-xs font-bold uppercase tracking-[0.18em] ${tone.chip}`}>
                Swag Solutions, Dambulla
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Based in Dambulla, Central Province, serving businesses and families in:
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-[#0f2540] shadow-2xs"
                  >
                    <MapPin size={13} className={tone.check} />
                    {area}
                  </span>
                ))}
              </div>
              <div className="mt-7 grid gap-3 text-sm font-semibold text-slate-700">
                <a href={`tel:${CONFIG.contact.phoneDial}`} className="flex items-center gap-3 hover:text-[#0f2540]">
                  <Phone size={16} className={tone.check} />
                  {CONFIG.contact.phoneDisplay}
                </a>
                <a href={`mailto:${CONFIG.contact.email}`} className="flex items-center gap-3 hover:text-[#0f2540]">
                  <Mail size={16} className={tone.check} />
                  {CONFIG.contact.email}
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* ──────────────────── WHAT WE OFFER ──────────────────── */}
      <section className="bg-[#edf3fa] px-6 py-22">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 max-w-3xl">
              <SectionChip tone={tone}>What we offer</SectionChip>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                {page.offersTitle}
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.offers.map((offer, idx) => {
              const Icon = ICONS[offer.icon] || CheckCircle2;
              const card = (
                <SpotlightCard
                  tilt
                  maxTilt={3.5}
                  spotlightColor={tone.spotlight}
                  className="sea-glass group h-full rounded-3xl p-6"
                >
                  <div
                    className={`mb-5 flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300 ${tone.iconBox}`}
                  >
                    <Icon size={21} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0f2540]">{offer.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{offer.desc}</p>
                  {offer.to && (
                    <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${tone.link}`}>
                      Learn more <ArrowRight size={15} />
                    </span>
                  )}
                </SpotlightCard>
              );
              return (
                <Reveal key={offer.title} delay={(idx % 3) * 70}>
                  {offer.to ? (
                    <Link to={offer.to} className="block h-full">
                      {card}
                    </Link>
                  ) : (
                    card
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CoastalWaveDivider fill="#dfeeec" accent="#0d9488" className="bg-[#edf3fa]" />

      {/* ──────────────────── POINTS & STEPS ──────────────────── */}
      <section className="bg-[#dfeeec] px-6 py-22">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <SectionChip tone={tone}>Why Swag Solutions</SectionChip>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540]">{page.pointsTitle}</h2>
              <div className="mt-7 grid gap-3">
                {page.points.map((point) => (
                  <div
                    key={point}
                    className="sea-glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700"
                  >
                    <CheckCircle2 size={17} className={`shrink-0 ${tone.check}`} />
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <SectionChip tone={tone}>Step by step</SectionChip>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540]">{page.stepsTitle}</h2>
              <div className="mt-7 grid gap-3">
                {page.steps.map((step, index) => (
                  <div key={step} className="sea-glass group flex items-center gap-4 rounded-2xl p-4">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black transition-colors ${tone.iconBox}`}
                    >
                      {index + 1}
                    </div>
                    <p className="font-semibold text-slate-800">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CoastalWaveDivider fill="#edf3fa" accent="#3b82f6" className="bg-[#dfeeec]" />

      {/* ──────────────────── EXTRAS (optional) ──────────────────── */}
      {page.extras && (
        <section className="bg-[#edf3fa] px-6 pt-22 pb-6">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-[#0f2540]">{page.extrasTitle}</h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {page.extras.map((extra, idx) => {
                const Icon = ICONS[extra.icon] || CheckCircle2;
                return (
                  <Reveal key={extra.title} delay={idx * 70}>
                    <Link to={extra.to} className="block h-full">
                      <SpotlightCard
                        tilt
                        maxTilt={3}
                        spotlightColor={tone.spotlight}
                        className="sea-glass group flex h-full flex-col rounded-3xl p-6"
                      >
                        <div
                          className={`mb-4 flex h-10 w-10 items-center justify-center rounded-2xl transition-colors duration-300 ${tone.iconBox}`}
                        >
                          <Icon size={19} />
                        </div>
                        <h3 className="text-lg font-bold text-[#0f2540]">{extra.title}</h3>
                        <p className="mt-2 flex-1 text-sm leading-7 text-slate-600">{extra.desc}</p>
                        <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${tone.link}`}>
                          {extra.cta} <ArrowRight size={15} />
                        </span>
                      </SpotlightCard>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────── FAQ ──────────────────── */}
      <section className="bg-[#edf3fa] px-6 py-22">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="mb-10 text-center">
              <SectionChip tone={tone}>Questions</SectionChip>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540]">Common questions</h2>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {page.faqs.map((faq) => (
              <Reveal key={faq.q}>
                <div className="sea-glass rounded-2xl p-6">
                  <h3 className="text-base font-bold text-[#0f2540]">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{faq.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── CTA ──────────────────── */}
      <section className="bg-gradient-to-b from-[#edf3fa] to-[#dfe9f4] px-6 pb-22">
        <Reveal>
          <div className="sea-glass mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className={`text-xs font-bold uppercase tracking-[0.18em] ${tone.chip}`}>Contact</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2540]">
                Talk to Swag Solutions in Dambulla.
              </h2>
              <p className="mt-3 text-slate-600">
                Send your idea by WhatsApp, phone or email. Also see:{' '}
                {relatedLinks.map((link, i) => (
                  <React.Fragment key={link.to}>
                    {i > 0 && ' · '}
                    <Link to={link.to} className={`font-semibold underline-offset-4 hover:underline ${tone.link}`}>
                      {link.label}
                    </Link>
                  </React.Fragment>
                ))}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-emerald btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href={`tel:${CONFIG.contact.phoneDial}`}
                className={`btn-3d-blue btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white`}
              >
                <Phone size={18} />
                Call
              </a>
              <a
                href={`mailto:${CONFIG.contact.email}`}
                className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-[#0f2540]"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
