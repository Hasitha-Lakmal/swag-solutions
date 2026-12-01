import React from 'react';
import { CONFIG } from '../config';
import SEO from '../components/SEO';
import SchemaMarkup from '../components/SchemaMarkup';
import { assetUrl } from '../utils/assetUrl';
import { CoastalHeroBackdrop, CoastalWaveDivider } from '../components/CoastalDecor';
import { Reveal, SpotlightCard } from '../components/InteractiveUI';
import {
  BarChart3,
  Boxes,
  CheckCircle2,
  Download,
  Mail,
  MessageCircle,
  ReceiptText,
  ShieldCheck,
  Store,
  Users,
} from 'lucide-react';

const contactMessage = encodeURIComponent('Hi, I want to know more about GPoS web-based POS system.');
const whatsappLink = `https://wa.me/${CONFIG.contact.whatsappNumber}?text=${contactMessage}`;

const features = [
  {
    icon: ReceiptText,
    title: 'Sales and billing',
    desc: 'Fast item search, cart workflow, discounts, payment tracking, returns, and printable receipts.',
  },
  {
    icon: Boxes,
    title: 'Inventory handling',
    desc: 'Item records, stock updates, GRN entries, stock movement, and low-stock aware workflows.',
  },
  {
    icon: BarChart3,
    title: 'Accounting reports',
    desc: 'Daily sales, cash and credit sales, revenue, cost, gross profit, and item performance reports.',
  },
  {
    icon: Users,
    title: 'Customer workflows',
    desc: 'Credit sale handling, customer names, bill references, and business-friendly records.',
  },
  {
    icon: ShieldCheck,
    title: 'Simple and user friendly',
    desc: 'Designed to be easy for staff to learn and use without a complicated workflow.',
  },
  {
    icon: Store,
    title: 'Business customization',
    desc: 'Can be adjusted for groceries, pharmacies, hardware shops, mini marts, and retail stores.',
  },
];

const industries = ['Retail shops', 'Grocery stores', 'Pharmacies', 'Hardware stores', 'Mini marts', 'Small businesses'];
const process = ['Discuss business workflow', 'Customize GPoS setup', 'Add products and settings', 'Train the team', 'Go live and support'];

const gposSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'GPoS POS System',
  operatingSystem: 'All (Web-based)',
  applicationCategory: 'BusinessApplication',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '34',
  },
  offers: {
    '@type': 'Offer',
    price: '0.00',
    priceCurrency: 'LKR',
  },
  description:
    'GPoS by Swag Solutions (Dambulla, Sri Lanka) is a complete web-based POS, inventory, and accounting system for retail shops, grocery stores, pharmacies, hardware shops, and small businesses in Dambulla, Matale, Central Province, and across Sri Lanka.',
  publisher: {
    '@type': 'Organization',
    name: 'Swag Solutions',
    url: 'https://swagsolutions.lk/',
  },
  areaServed: ['Dambulla', 'Matale', 'Sigiriya', 'Galewela', 'Habarana', 'Kandy', 'Sri Lanka'],
};

export default function Gpos() {
  return (
    <div className="bg-[#e8eff7] text-[#0f2540]">
      <SEO
        title="GPoS Web-Based POS & Inventory System"
        description="GPoS by Swag Solutions is a complete web-based POS, inventory management, and business accounting system for Sri Lankan retail shops, groceries, pharmacies, and hardware stores."
        keywords="gpos pos, web based pos system sri lanka, inventory management software, retail shop billing software, shop billing system, small business pos"
      />
      <SchemaMarkup schema={gposSchema} />

      {/* ──────────────────── COASTAL LAGOON HERO (SEAMLESS BEHIND HEADER) ──────────────────── */}
      <section className="relative overflow-hidden px-6 pb-28 pt-32 text-[#0f2540]">
        <CoastalHeroBackdrop tone="emerald" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.94fr_1.06fr] lg:items-center">
          <div>
            <div className="sea-glass animate-hero-enter mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
              <Store size={15} />
              GPoS web-based POS system
            </div>
            <h1
              className="animate-hero-enter text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl"
              style={{ animationDelay: '90ms' }}
            >
              Complete POS, inventory, and accounting system for{' '}
              <span className="text-gradient-emerald bg-clip-text text-transparent">
                growing shops.
              </span>
            </h1>
            <p
              className="animate-hero-enter mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
              style={{ animationDelay: '180ms' }}
            >
              GPoS is a full web-based POS and inventory system built by Swag Solutions in Dambulla
              for shops across Dambulla, Matale, Central Province, and Sri Lanka that need reliable
              billing, stock control, reports, and daily operation handling — simple to operate and
              built without unnecessary complexity.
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
                WhatsApp for GPoS
                <MessageCircle size={18} />
              </a>
              <a
                href={assetUrl('gpos-brochure.pdf')}
                download
                className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-[#0f2540] hover:text-teal-800"
              >
                Download PDF
                <Download size={18} />
              </a>
            </div>
          </div>

          <div className="animate-hero-enter" style={{ animationDelay: '340ms' }}>
            <SpotlightCard
              tilt
              maxTilt={4.5}
              spotlightColor="rgba(13, 148, 136, 0.14)"
              className="sea-glass rounded-3xl p-3.5"
            >
              <div className="mb-3 flex items-center justify-between px-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="rounded-full bg-teal-50/90 px-3 py-0.5 text-[11px] font-semibold text-teal-800">
                  GPoS Live Dashboard
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/80 bg-slate-200/70 shadow-inner">
                <img
                  src={assetUrl('gpos-dashboard.png')}
                  alt="GPoS dashboard screenshot"
                  className="h-auto min-h-64 w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* ──────────────────── FEATURES ──────────────────── */}
      <section className="bg-[#edf3fa] px-6 py-22">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 max-w-3xl">
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
                Features
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                Everything needed for daily shop operations, without making it hard to use.
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title} delay={(idx % 3) * 70}>
                  <SpotlightCard
                    tilt
                    maxTilt={3.5}
                    spotlightColor="rgba(13, 148, 136, 0.11)"
                    className="sea-glass group h-full rounded-3xl p-6"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600/12 text-teal-700 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                      <Icon size={21} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0f2540]">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{feature.desc}</p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CoastalWaveDivider fill="#dfeeec" accent="#0d9488" className="bg-[#edf3fa]" />

      {/* ──────────────────── SUITABLE & DELIVERY ──────────────────── */}
      <section className="bg-[#dfeeec] px-6 py-22">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
                Suitable for
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540]">
                Built for real local businesses.
              </h2>
              <div className="mt-7 flex flex-wrap gap-3">
                {industries.map((industry) => (
                  <span
                    key={industry}
                    className="sea-glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700"
                  >
                    <CheckCircle2 size={16} className="text-teal-600" />
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
                How we deliver
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540]">
                Customized to the customer&apos;s workflow.
              </h2>
              <div className="mt-7 grid gap-3">
                {process.map((step, index) => (
                  <div
                    key={step}
                    className="sea-glass group flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600/12 text-sm font-black text-teal-800 transition-colors group-hover:bg-teal-600 group-hover:text-white">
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

      <CoastalWaveDivider fill="#edf3fa" accent="#f59e0b" className="bg-[#dfeeec]" />

      {/* ──────────────────── CTA ──────────────────── */}
      <section className="bg-gradient-to-b from-[#edf3fa] to-[#dfe9f4] px-6 py-22">
        <Reveal>
          <div className="sea-glass mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Get GPoS</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2540]">
                Want to sell this to your business?
              </h2>
              <p className="mt-3 text-slate-600">
                Contact Swag Solutions for pricing, setup, customization, and demo details.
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
                href={`mailto:${CONFIG.contact.email}`}
                className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-[#0f2540] hover:text-teal-800"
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
