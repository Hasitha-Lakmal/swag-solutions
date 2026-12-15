import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONFIG } from '../config';
import SEO from '../components/SEO';
import SchemaMarkup from '../components/SchemaMarkup';
import { assetUrl } from '../utils/assetUrl';
import PieceAssemblySection from '../components/PieceAssemblySection';
import { CoastalWaveDivider } from '../components/CoastalDecor';
import { Reveal, SpotlightCard } from '../components/InteractiveUI';
import { useSkyMood } from '../context/useSkyMood';
import { localPageLinks } from './local/localPages';
import KandyanPeraheraStrip from './wedding/KandyanPeraheraStrip';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Calculator,
  CheckCircle2,
  Code,
  Download,
  FileText,
  Globe,
  Headset,
  Heart,
  Image as ImageIcon,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  QrCode,
  ReceiptText,
  Search,
  ShieldCheck,
  Table,
  Terminal,
  Type,
  Utensils,
  X,
  Zap,
} from 'lucide-react';

const coreServices = [
  {
    num: '01',
    icon: Globe,
    title: 'Web Solutions',
    desc: 'Fast, responsive websites and web apps built around your workflow.',
    iconClass: 'bg-blue-600/10 text-blue-700 ring-blue-300/60 group-hover:bg-blue-600 group-hover:text-white',
    spotlight: 'rgba(59, 130, 246, 0.11)',
    tags: ['Business Sites', 'Web Apps', 'SEO Ready'],
  },
  {
    num: '02',
    icon: Code,
    title: 'Custom Software',
    desc: 'Business systems, dashboards, and automations that reduce manual work.',
    iconClass: 'bg-amber-600/10 text-amber-700 ring-amber-300/60 group-hover:bg-amber-600 group-hover:text-white',
    spotlight: 'rgba(217, 119, 6, 0.1)',
    tags: ['POS & ERP', 'Dashboards', 'Automation'],
  },
  {
    num: '03',
    icon: Headset,
    title: 'IT Support',
    desc: 'Reliable setup, maintenance, and support for everyday business tech.',
    iconClass: 'bg-teal-600/10 text-teal-700 ring-teal-300/60 group-hover:bg-teal-600 group-hover:text-white',
    spotlight: 'rgba(13, 148, 136, 0.11)',
    tags: ['Setup', 'Training', 'Ongoing Care'],
  },
];

const businessTools = [
  {
    icon: Table,
    category: 'business',
    badge: 'Business',
    title: 'Mini Excel POS Tool',
    desc: 'A free lightweight POS utility. For a full sellable system, see GPoS.',
    link: '/tools/excel-pos',
  },
  {
    icon: Calculator,
    category: 'business',
    badge: 'Finance',
    title: 'Leasing Calculator',
    desc: 'Calculate installments, rates, and repayment plans quickly.',
    link: '/tools/leasing-calculator',
  },
  {
    icon: Printer,
    category: 'business',
    badge: 'Banking',
    title: 'Cheque Writer',
    desc: 'Format and print clean bank cheques from the browser.',
    link: '/tools/cheque-writer',
  },
  {
    icon: Type,
    category: 'business',
    badge: 'Finance',
    title: 'Numbers to Words',
    desc: 'Convert amounts into written words for financial documents.',
    link: '/tools/numbers-to-words',
  },
];

const utilityTools = [
  {
    icon: Search,
    category: 'utility',
    badge: 'Hospitality',
    title: 'Lost & Found DB',
    desc: 'Track hotel lost-and-found items with a simple Excel workflow.',
    link: '/tools/lost-and-found',
  },
  {
    icon: Utensils,
    category: 'utility',
    badge: 'Restaurant',
    title: 'Resto Restaurant POS',
    desc: 'Restaurant billing, menu management, reports, and Excel import/export.',
    link: '/tools/resto',
  },
  {
    icon: QrCode,
    category: 'utility',
    badge: 'Utility',
    title: 'QR Code Generator',
    desc: 'Create clean QR codes for links, text, and contact details.',
    link: '/tools/qr-generator',
  },
  {
    icon: ImageIcon,
    category: 'utility',
    badge: 'Media',
    title: 'Image Compressor',
    desc: 'Reduce image file sizes while keeping visible quality.',
    link: '/tools/image-compressor',
  },
  {
    icon: FileText,
    category: 'utility',
    badge: 'Documents',
    title: 'PDF Tools',
    desc: 'Merge, split, and work with PDF files in the browser.',
    link: '/tools/pdf-tools',
  },
];

const allTools = [...businessTools, ...utilityTools];

const weddingHighlights = [
  'Animated බුලත් අත & Perahera greeting',
  'Playable මඟුල් පරක්කුව puzzle game',
  '4 animated ceremony videos',
  '100% customized to your theme',
];

const weddingPreviewMoments = [
  { id: 'poruwa', label: 'පෝරුව', time: 'පෙ.ව. 10.00', video: 'wedding/poruwa-video.mp4' },
  { id: 'cake', label: 'පහන & කේක්', time: 'පෙ.ව. 11.15', video: 'wedding/cake-video.mp4' },
  { id: 'feast', label: 'භෝජනය', time: 'ප.ව. 12.30', video: 'wedding/feast-video.mp4' },
  { id: 'goingaway', label: 'පිටත්ව යාම', time: 'ප.ව. 3.30', video: 'wedding/goingaway-video.mp4' },
];

const gposFeatures = [
  {
    icon: ReceiptText,
    title: 'Sales and billing',
    desc: 'Fast cashier workflow, receipts, discounts, returns, and daily sales tracking.',
    metric: 'Fast Checkout',
  },
  {
    icon: Boxes,
    title: 'Inventory handling',
    desc: 'Stock control, GRN, item management, low-stock awareness, and product records.',
    metric: 'Live Stock Sync',
  },
  {
    icon: BarChart3,
    title: 'Accounting reports',
    desc: 'Revenue, profit, credit sales, customer savings, and business performance reports.',
    metric: 'Instant P&L',
  },
  {
    icon: ShieldCheck,
    title: 'Web-based system',
    desc: 'Runs in the browser and can be customized for shops, groceries, pharmacies, and more.',
    metric: 'Browser Ready',
  },
];

const zentaHighlights = [
  {
    icon: Calculator,
    title: 'Daily cash and bank',
    desc: 'Income, expenses, transfers, cash count and day close for every outlet.',
  },
  {
    icon: Printer,
    title: 'Cheques under control',
    desc: 'Issued and received cheques, realise and bounce, and bank reconciliation.',
  },
  {
    icon: Boxes,
    title: 'Suppliers and customers',
    desc: 'Bill-wise payments and receipts, returns, statements and aging.',
  },
  {
    icon: BarChart3,
    title: 'True profit and reports',
    desc: 'Profit and loss with stock value, balance sheet, cash flow and daily summary.',
  },
  {
    icon: ReceiptText,
    title: 'HR and payroll',
    desc: 'Monthly payroll with EPF and ETF, OT, allowances, payslips and staff loans.',
  },
  {
    icon: ShieldCheck,
    title: 'Users, audit and backups',
    desc: 'User rights, a full change log, and automatic backups with one-click restore.',
  },
];

const technologies = ['React', 'Laravel', 'PHP', 'Tailwind CSS', 'MySQL', 'REST APIs', 'AWS'];

const toolUpgradeOptions = [
  {
    title: 'Customize a free tool',
    desc: 'Need one of these tools changed for your business workflow, reports, branding, or Sinhala/English documents? We can turn it into a tailored system.',
  },
  {
    title: 'Move from simple POS to GPoS',
    desc: 'The free POS is useful for trying the workflow. GPoS Pro is the complete version for real shops with setup, support, inventory, and reports.',
  },
  {
    title: 'Build a new business tool',
    desc: 'If your team still uses paper, Excel, or repeated manual work, we can build a clean browser-based tool around that process.',
  },
];

const aboutPoints = [
  'Built around Sri Lankan business workflows',
  'Clear communication through WhatsApp, calls, and email',
  'Simple interfaces that staff can learn quickly',
  'Custom support after launch when the business grows',
];

function ToolCard({ tool }) {
  const Icon = tool.icon;
  return (
    <Link to={tool.link} className="group block h-full">
      <SpotlightCard
        tilt
        maxTilt={3.5}
        spotlightColor="rgba(59, 130, 246, 0.11)"
        className="sea-glass h-full min-h-44 rounded-3xl p-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0f2540]/8 text-[#0f2540] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0f2540] group-hover:text-white">
            <Icon size={20} />
          </div>
          <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 shadow-2xs transition-colors group-hover:bg-blue-50 group-hover:text-blue-700">
            {tool.badge}
          </span>
        </div>
        <h4 className="text-base font-bold text-[#0f2540] transition-colors group-hover:text-blue-700">
          {tool.title}
        </h4>
        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{tool.desc}</p>
        <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-700 transition-all group-hover:gap-2">
          Open tool <ArrowRight size={13} />
        </div>
      </SpotlightCard>
    </Link>
  );
}

const homeWeddingMandalas = [
  { left: '4%', size: 46, opacity: 0.22, dur: '26s', delay: '-3s', sway: '14px' },
  { left: '88%', size: 54, opacity: 0.2, dur: '30s', delay: '-11s', sway: '-16px' },
  { left: '48%', size: 28, opacity: 0.16, dur: '22s', delay: '-7s', sway: '10px' },
  { left: '16%', size: 26, opacity: 0.18, dur: '24s', delay: '-16s', sway: '12px' },
  { left: '72%', size: 36, opacity: 0.19, dur: '28s', delay: '-19s', sway: '-12px' },
  { left: '94%', size: 24, opacity: 0.2, dur: '20s', delay: '-5s', sway: '-10px' },
];

function HomeSinhalaCountdown() {
  const [t, setT] = useState({ d: '42', h: '14', m: '30', s: '00' });

  useEffect(() => {
    const pad = (n) => String(n).padStart(2, '0');
    const fixedTarget = new Date('2026-11-15T09:00:00').getTime();
    const target = fixedTarget > Date.now() ? fixedTarget : Date.now() + 42 * 86400000 + 14 * 3600000;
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
  }, []);

  return (
    <div
      className="relative z-10 mt-5 inline-grid grid-cols-4 gap-2 sm:gap-2.5"
      style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
    >
      {[
        ['d', 'දින'],
        ['h', 'පැය'],
        ['m', 'මිනිත්තු'],
        ['s', 'තත්පර'],
      ].map(([k, label]) => (
        <div
          key={label}
          className="min-w-[60px] rounded-2xl border border-[#c59b38]/45 bg-white/70 px-3 py-2 text-center shadow-2xs backdrop-blur-xs sm:min-w-[68px]"
        >
          <span
            className="block text-xl font-extrabold leading-none text-[#5c1a1b] tabular-nums sm:text-2xl"
            style={{ fontFamily: "'Abhaya Libre', 'Noto Serif Sinhala', serif" }}
          >
            {t[k]}
          </span>
          <span className="mt-1 block text-[10px] font-bold text-[#9a6b16]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function HomeWeddingMandalas() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {homeWeddingMandalas.map((m, idx) => (
        <div
          key={idx}
          className="home-mandala-fall absolute -top-16"
          style={{
            left: m.left,
            width: m.size,
            height: m.size,
            opacity: m.opacity,
            animationDuration: m.dur,
            animationDelay: m.delay,
            '--home-sway': m.sway,
          }}
        >
          <svg viewBox="0 0 80 80" fill="none" className="h-full w-full">
            <circle cx="40" cy="40" r="35" stroke="#b88923" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="40" cy="40" r="26" stroke="#9a6b16" strokeWidth="1" />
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
                fillOpacity="0.4"
                transform={`rotate(${i * 45} 40 40)`}
              />
            ))}
            <circle cx="40" cy="40" r="4.2" fill="#c59b38" />
          </svg>
        </div>
      ))}
      <style>{`
        @keyframes homeMandalaFall {
          0% { transform: translate3d(0, 0, 0) rotate(0deg); }
          33% { transform: translate3d(var(--home-sway), 260px, 0) rotate(140deg); }
          66% { transform: translate3d(calc(var(--home-sway) * -0.7), 520px, 0) rotate(280deg); }
          100% { transform: translate3d(0, 820px, 0) rotate(420deg); }
        }
        .home-mandala-fall {
          animation-name: homeMandalaFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
}

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://swagsolutions.lk/#website',
      url: 'https://swagsolutions.lk/',
      name: 'Swag Solutions',
      description:
        'Software company in Dambulla, Sri Lanka building GPoS POS systems, Zenta accounting & payroll software, websites, custom business software, digital wedding invitations and free tools.',
      publisher: { '@id': 'https://swagsolutions.lk/#organization' },
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': 'https://swagsolutions.lk/#organization',
      name: 'Swag Solutions',
      alternateName: 'Swag Solutions Dambulla',
      description:
        'Software company based in Dambulla, Sri Lanka specializing in GPoS POS systems, Zenta accounting and payroll software, responsive business websites, custom software development, and digital wedding invitations.',
      image: 'https://swagsolutions.lk/logo.png',
      logo: 'https://swagsolutions.lk/logo.png',
      url: 'https://swagsolutions.lk/',
      telephone: '+94706702048',
      email: 'info@swagsolutions.lk',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'LK',
        addressRegion: 'Central Province',
        addressLocality: 'Dambulla',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 7.8731,
        longitude: 80.6517,
      },
      areaServed: [
        { '@type': 'City', name: 'Dambulla' },
        { '@type': 'City', name: 'Sigiriya' },
        { '@type': 'City', name: 'Galewela' },
        { '@type': 'City', name: 'Matale' },
        { '@type': 'City', name: 'Habarana' },
        { '@type': 'City', name: 'Kandy' },
        { '@type': 'City', name: 'Kurunegala' },
        { '@type': 'AdministrativeArea', name: 'Central Province' },
        { '@type': 'Country', name: 'Sri Lanka' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software, POS & Web Services in Dambulla, Sri Lanka',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'GPoS Web-Based POS Systems in Dambulla & Sri Lanka',
              url: 'https://swagsolutions.lk/gpos/',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Zenta Accounting & Payroll Software',
              url: 'https://swagsolutions.lk/zenta/',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Software & Website Development in Dambulla',
              url: 'https://swagsolutions.lk/',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Digital Wedding Invitations Sri Lanka',
              url: 'https://swagsolutions.lk/wedding/',
            },
          },
        ],
      },
      sameAs: ['https://wa.me/94706702048'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://swagsolutions.lk/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Which software company in Dambulla builds POS systems and custom websites?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Swag Solutions is a software company based in Dambulla, Central Province, Sri Lanka that builds custom websites, business software, the GPoS web-based POS system, Zenta accounting and payroll software, and digital wedding invitations.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Swag Solutions provide POS systems for shops in Dambulla and Matale?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. GPoS by Swag Solutions is a complete web-based POS, billing, GRN, inventory, and profit reporting system tailored for retail shops, groceries, pharmacies, hardware stores, and mini marts across Dambulla, Matale, Sigiriya, Galewela, and all of Sri Lanka.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I try Zenta accounting and payroll software before buying?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Zenta Accounts for Windows 10 and 11 includes a 14-day free trial with all features, including daily cash and bank, cheque tracking, supplier and customer billing, EPF/ETF payroll, and automatic backups.',
          },
        },
      ],
    },
  ],
};

export default function Home() {
  const { mood } = useSkyMood();
  const [toolFilter, setToolFilter] = useState('all');
  const [toolQuery, setToolQuery] = useState('');
  const [activeGposIdx, setActiveGposIdx] = useState(0);
  const [activeWeddingIdx, setActiveWeddingIdx] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => {
      setActiveWeddingIdx((idx) => (idx + 1) % weddingPreviewMoments.length);
    }, 5500);
    return () => clearTimeout(id);
  }, [activeWeddingIdx]);

  const weddingMessage = encodeURIComponent('Hi, I want to request a custom wedding invitation webpage.');
  const generalWhatsappMessage = encodeURIComponent('Hi, I want to know more about Swag Solutions.');

  const filteredTools = (
    toolFilter === 'all'
      ? allTools
      : toolFilter === 'business'
        ? businessTools
        : utilityTools
  ).filter((tool) => {
    const q = toolQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      tool.title.toLowerCase().includes(q) ||
      tool.desc.toLowerCase().includes(q) ||
      tool.badge.toLowerCase().includes(q)
    );
  });

  // Subtle ambient horizon tint synced gently to the living Oruwa sky mood
  const ambientGlowClass =
    mood === 'evening'
      ? 'bg-amber-300/18'
      : mood === 'drizzle'
        ? 'bg-slate-400/18'
        : 'bg-sky-300/18';

  return (
    <div className="bg-[#e8eff7] text-[#0f2540]">
      <SEO
        title="Websites, GPoS POS and Custom Software Sri Lanka"
        description="Swag Solutions builds premium websites, custom software, GPoS web-based POS systems, digital wedding invitations, and free tools for Sri Lankan businesses."
        keywords="Swag Solutions, free tools, wedding card sri lanka, pos system sri lanka, gpos, web solution colombo, software development sri lanka"
      />
      <SchemaMarkup schema={homeSchema} />

      {/* ──────────────────── MAIN HERO: LIVING SRI LANKAN COASTAL ORUWA ──────────────────── */}
      <PieceAssemblySection />

      {/* ──────────────────── SERVICES SECTION (CALM COASTAL GLASS) ──────────────────── */}
      <section id="services" className="relative overflow-hidden bg-[#edf3fa] px-6 py-22">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full blur-3xl transition-colors duration-[4000ms] ${ambientGlowClass}`}
        />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
              <div>
                <span className="sea-glass inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                  <Zap size={13} /> What we do
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                  Build the useful parts of your digital business.
                </h2>
              </div>
              <p className="text-lg leading-8 text-slate-600 lg:pl-8">
                We focus on clean implementation, maintainable systems, and interfaces your
                team can actually use every day.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {coreServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 90}>
                  <SpotlightCard
                    tilt
                    maxTilt={4}
                    spotlightColor={service.spotlight}
                    className="sea-glass group h-full rounded-3xl p-7"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-all duration-300 group-hover:scale-105 ${service.iconClass}`}
                      >
                        <Icon size={22} />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-widest text-slate-400 transition-colors group-hover:text-blue-600">
                        {service.num}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0f2540]">{service.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-7 text-slate-600">{service.desc}</p>
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/70 pt-5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition-colors group-hover:bg-blue-50 group-hover:text-blue-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CoastalWaveDivider fill="#dfeeec" accent="#0d9488" className="bg-[#edf3fa]" />

      {/* ──────────────────── GPOS SHOWCASE (LAGOON TEAL SEA-GLASS) ──────────────────── */}
      <section
        id="gpos"
        className="relative overflow-hidden bg-gradient-to-b from-[#dfeeec] via-[#e6f1f0] to-[#e4eff4] px-6 py-22"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.94fr_1.06fr] lg:items-center">
            <Reveal>
              <div>
                <div className="sea-glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-800">
                  <Table size={14} />
                  GPoS web-based POS system
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                  A complete POS system for shops that need{' '}
                  <span className="text-gradient-emerald bg-clip-text text-transparent">
                    more than simple billing.
                  </span>
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-600">
                  GPoS is our full business management system built for sales, inventory,
                  accounting reports, stock handling, and day-to-day shop operations. It is
                  user friendly, easy to learn, and built without unnecessary complexity.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/gpos"
                    className="btn-3d-emerald btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-white"
                  >
                    View GPoS page
                    <ArrowRight size={18} />
                  </Link>
                  <a
                    href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20GPoS%20POS%20system.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-[#0f2540] hover:text-teal-800"
                  >
                    WhatsApp GPoS
                    <MessageCircle size={17} />
                  </a>
                  <a
                    href={assetUrl('gpos-brochure.pdf')}
                    download
                    className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-slate-700 hover:text-[#0f2540]"
                  >
                    Download PDF brochure
                    <Download size={17} />
                  </a>
                  <Link
                    to={{ pathname: '/', hash: '#tools' }}
                    className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-white/60 hover:text-[#0f2540]"
                  >
                    View free tools
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid gap-4 sm:grid-cols-2">
                {gposFeatures.map((feature, idx) => {
                  const Icon = feature.icon;
                  const isSelected = activeGposIdx === idx;
                  return (
                    <div
                      key={feature.title}
                      onMouseEnter={() => setActiveGposIdx(idx)}
                      onClick={() => setActiveGposIdx(idx)}
                      className="cursor-pointer"
                    >
                      <SpotlightCard
                        tilt
                        maxTilt={4}
                        spotlightColor="rgba(13, 148, 136, 0.13)"
                        className={`sea-glass h-full rounded-3xl p-5 transition-all ${
                          isSelected ? 'ring-2 ring-teal-500/50' : ''
                        }`}
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                              isSelected
                                ? 'bg-teal-600 text-white shadow-sm'
                                : 'bg-teal-600/12 text-teal-700'
                            }`}
                          >
                            <Icon size={20} />
                          </div>
                          <span className="rounded-full bg-teal-50/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-800">
                            {feature.metric}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[#0f2540]">{feature.title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-slate-600">{feature.desc}</p>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="sea-glass mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center">
              <p className="text-sm leading-7 text-slate-700">
                Suitable for retail shops, grocery stores, pharmacies, hardware stores,
                mini marts, and small businesses that need a reliable web-based POS system.
                Features and workflow can be customized according to the customer&apos;s business.
              </p>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-teal-800">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                Customizable Workflow
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <CoastalWaveDivider fill="#e2ecf7" accent="#3b82f6" className="bg-[#e4eff4]" />

      {/* ──────────────────── ZENTA SHOWCASE (OCEAN BLUE SEA-GLASS) ──────────────────── */}
      <section id="zenta" className="relative overflow-hidden bg-[#e2ecf7] px-6 py-22">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
            <Reveal>
              <div>
                <div className="sea-glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                  <ReceiptText size={14} />
                  Zenta accounts system
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                  Every rupee of your shop,{' '}
                  <span className="text-gradient-blue bg-clip-text text-transparent">
                    under control.
                  </span>
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-600">
                  Zenta is our Windows accounting and payroll software. It keeps cash, bank,
                  cheques, suppliers, customers, staff salaries and profit in one place, across
                  several PCs and outlets.
                </p>

                <div className="sea-glass mt-6 flex items-center gap-4 rounded-3xl p-4">
                  <img
                    src={assetUrl('zenta/zenta-icon.png')}
                    alt="Zenta icon"
                    className="h-12 w-12 shrink-0 rounded-2xl shadow-xs"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0f2540]">Zenta Desktop · Windows 10 / 11</p>
                    <p className="text-xs text-slate-600">
                      14-day free trial with every feature · Multi-PC &amp; automatic backups
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/zenta"
                    className="btn-3d-blue btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white"
                  >
                    View Zenta page
                    <ArrowRight size={18} />
                  </Link>
                  <a
                    href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Zenta%20Accounts.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-[#0f2540] hover:text-blue-700"
                  >
                    WhatsApp Zenta
                    <MessageCircle size={18} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid gap-4 sm:grid-cols-2">
                {zentaHighlights.map(({ icon: Icon, title, desc }) => (
                  <SpotlightCard
                    key={title}
                    tilt
                    maxTilt={3.5}
                    spotlightColor="rgba(37, 99, 235, 0.11)"
                    className="sea-glass group rounded-3xl p-5"
                  >
                    <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600/12 text-blue-700 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={19} />
                    </div>
                    <h3 className="text-base font-bold text-[#0f2540]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">{desc}</p>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CoastalWaveDivider fill="#f4ede2" accent="#f59e0b" className="bg-[#e2ecf7]" />

      {/* ──────────────────── WEDDING CARDS (OPEN HERITAGE + ANIMATED MANDALAS & PERAHERA) ──────────────────── */}
      <section
        id="wedding"
        className="relative overflow-hidden bg-gradient-to-b from-[#f4ede2] via-[#f1edf4] to-[#edf2f8] px-6 pb-16 pt-22"
      >
        {/* Gently Falling Spinning Kandyan Lotus Mandala Blossoms */}
        <HomeWeddingMandalas />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
          <Reveal>
            <div className="max-w-xl">
              <div className="sea-glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600">
                <Heart size={14} className="animate-heart-pulse" />
                Custom wedding webpages
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                A private wedding page, crafted just for your story.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Share one unforgettable Sri Lankan digital invitation link via WhatsApp or SMS —
                opening with an animated <span className="font-semibold text-[#5c1a1b]">බුලත් අත</span>{' '}
                welcome &amp; Perahera procession, a playable{' '}
                <span className="font-semibold text-[#5c1a1b]">මඟුල් පරක්කුව</span> wooden puzzle,
                animated ceremony moments, venue map, and personalized guest links.
              </p>

              {/* Clear Sample Note */}
              <div className="sea-glass mt-6 rounded-2xl px-5 py-4 text-sm leading-6 text-slate-700">
                <span className="font-bold text-[#0f2540]">Just a sample —</span> every theme,
                language (Sinhala, English or Tamil), ceremony video, photo, and interactive detail
                is 100% customized around your big day.
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {weddingHighlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs"
                  >
                    <CheckCircle2 size={14} className="text-teal-600" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link
                  to="/wedding"
                  className="btn-3d-blue btn-shine inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
                >
                  Open Interactive Sample
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${weddingMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[#0f2540] hover:text-blue-700"
                >
                  <MessageCircle size={16} />
                  Customize Yours
                </a>
              </div>
            </div>
          </Reveal>

          {/* Open, Frameless Royal Ceremony Showcase Floating Directly on the Page */}
          <Reveal delay={120}>
            <div className="relative flex flex-col items-center text-center lg:mt-8">
              {/* Soft Rotating Golden Mandala Halo Behind the Video */}
              <svg
                viewBox="0 0 360 360"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 opacity-[0.16] sm:h-[420px] sm:w-[420px]"
                style={{ animation: 'spin 85s linear infinite' }}
              >
                <circle cx="180" cy="180" r="168" stroke="#b88923" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx="180" cy="180" r="146" stroke="#9a6b16" strokeWidth="1.2" />
                {Array.from({ length: 16 }).map((_, i) => (
                  <path
                    key={i}
                    d="M180 26 Q192 52 180 72 Q168 52 180 26 Z"
                    fill="#dfb758"
                    fillOpacity="0.22"
                    stroke="#9a6b16"
                    strokeWidth="1"
                    transform={`rotate(${i * 22.5} 180 180)`}
                  />
                ))}
              </svg>

              {/* Floating Sinhala Calligraphy Title */}
              <div className="relative z-10 mb-3">
                <p
                  className="text-xs font-bold tracking-[0.2em] text-[#9a6b16]"
                  style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
                >
                  ~ ශ්‍රී සුබ මංගල ආරාධනාව ~
                </p>
                <p
                  className="mt-0.5 text-3xl font-extrabold leading-tight text-[#5c1a1b] sm:text-4xl"
                  style={{ fontFamily: "'Abhaya Libre', 'Noto Serif Sinhala', serif" }}
                >
                  සචිනි <span className="text-2xl text-[#b88923]">සහ</span> තරිඳු
                </p>
              </div>

              {/* Open Full 16:9 Golden-Rimmed Ceremony Video (No Outer Phone Box) */}
              <div
                className="relative z-10 w-full max-w-[500px] overflow-hidden rounded-[22px] p-[4px] shadow-[0_24px_60px_-18px_rgba(92,26,27,0.34)]"
                style={{
                  background:
                    'linear-gradient(145deg, #e7c873 0%, #a97c1e 50%, #f3d789 100%)',
                }}
              >
                <div className="relative aspect-video overflow-hidden rounded-[18px] bg-[#2a0c0d]">
                  {/* All 4 Ceremony Videos Mounted & Crossfaded Smoothly (Zero Blink/Cut) */}
                  {weddingPreviewMoments.map((m, idx) => {
                    const isActive = idx === activeWeddingIdx;
                    return (
                      <video
                        key={m.id}
                        src={assetUrl(m.video)}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out ${
                          isActive ? 'z-10 scale-100 opacity-100' : 'z-0 scale-[1.03] opacity-0'
                        }`}
                      />
                    );
                  })}
                  <span
                    className="pointer-events-none absolute left-3 top-2.5 z-20 rounded-full border border-[#f3d27a]/65 bg-[#5c1a1b]/85 px-3 py-0.5 text-[11px] font-bold text-[#fef3c7] backdrop-blur-xs transition-all duration-500"
                    style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
                  >
                    {weddingPreviewMoments[activeWeddingIdx].label} ·{' '}
                    {weddingPreviewMoments[activeWeddingIdx].time}
                  </span>
                  {/* Subtle Golden Auto-Advance Progress Hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-black/25"
                  >
                    <div
                      key={activeWeddingIdx}
                      className="h-full bg-gradient-to-r from-[#dfb758] via-[#fef08a] to-[#c59b38]"
                      style={{ animation: 'weddingProgressFill 5.5s linear forwards' }}
                    />
                  </div>
                </div>
              </div>
              <style>{`
                @keyframes weddingProgressFill {
                  from { width: 0%; }
                  to { width: 100%; }
                }
              `}</style>

              {/* Clean Floating 4-Event Switcher Pills */}
              <div
                className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-2"
                style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
              >
                {weddingPreviewMoments.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveWeddingIdx(idx)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-bold transition-all ${
                      activeWeddingIdx === idx
                        ? 'border-[#5c1a1b] bg-[#5c1a1b] text-[#fef3c7] shadow-sm'
                        : 'border-[#c59b38]/55 bg-white/80 text-[#5c1a1b] backdrop-blur-xs hover:bg-[#f3e1b9]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {/* Airy Sinhala Countdown Filling the Space Gracefully Above the Perahera */}
              <HomeSinhalaCountdown />
            </div>
          </Reveal>
        </div>

        {/* Full-Width Frameless Animated Sri Lankan Perahera Marching Across the Section */}
        <div className="relative z-10 mx-auto mt-6 max-w-6xl">
          <KandyanPeraheraStrip variant="parchment" />
        </div>
      </section>

      <CoastalWaveDivider fill="#edf3fa" accent="#60a5fa" className="bg-[#edf2f8]" />

      {/* ──────────────────── FREE TOOLS SECTION ──────────────────── */}
      <section id="tools" className="bg-[#edf3fa] px-6 py-22">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="sea-glass inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                  <Layers size={13} /> Free browser tools
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                  Useful browser tools, ready to use.
                </h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
                  Small utilities for business, finance, hospitality, files, and everyday admin work.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={toolQuery}
                    onChange={(e) => setToolQuery(e.target.value)}
                    placeholder="Search tools..."
                    aria-label="Search free tools"
                    className="w-full rounded-full border border-white/80 bg-white/75 py-2.5 pl-9 pr-8 text-sm text-slate-800 shadow-xs backdrop-blur outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 sm:w-52"
                  />
                  {toolQuery && (
                    <button
                      type="button"
                      onClick={() => setToolQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className="sea-glass inline-flex w-fit flex-wrap gap-1 rounded-full p-1">
                  {[
                    { id: 'all', label: `All (${allTools.length})` },
                    { id: 'business', label: `Business (${businessTools.length})` },
                    { id: 'utility', label: `Utilities (${utilityTools.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setToolFilter(tab.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-all sm:text-sm ${
                        toolFilter === tab.id
                          ? 'bg-[#0f2540] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#0f2540]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {filteredTools.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool, index) => (
                <Reveal key={tool.title} delay={(index % 3) * 60}>
                  <ToolCard tool={tool} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="sea-glass mt-10 rounded-3xl p-10 text-center">
              <p className="text-sm font-semibold text-slate-600">
                No tools matched &ldquo;{toolQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setToolQuery('');
                  setToolFilter('all');
                }}
                className="btn-3d-blue mt-3 cursor-pointer rounded-full px-5 py-2 text-xs font-bold text-white"
              >
                Show all tools
              </button>
            </div>
          )}

          {/* Frosted Sea-Glass Upgrade Banner */}
          <Reveal delay={100}>
            <div className="sea-glass mt-14 rounded-3xl p-7 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                    Need a business version?
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0f2540] md:text-3xl">
                    Free tools are a starting point. We can build the full workflow.
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    Try the tools, then contact us when you need branded screens, user accounts,
                    reports, backups, or a custom system for your shop, hotel, office, or event.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                        'Hi, I tried a free tool and want a customized business version.',
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d-blue btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-white"
                    >
                      Customize a tool
                      <MessageCircle size={18} />
                    </a>
                    <Link
                      to="/gpos"
                      className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-[#0f2540] hover:text-blue-700"
                    >
                      See GPoS Pro
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {toolUpgradeOptions.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/80 bg-white/55 p-5 backdrop-blur-xs"
                    >
                      <h4 className="text-sm font-bold text-[#0f2540]">{item.title}</h4>
                      <p className="mt-2 text-xs leading-6 text-slate-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CoastalWaveDivider fill="#e2ecf7" accent="#0d9488" className="bg-[#edf3fa]" />

      {/* ──────────────────── ABOUT SECTION ──────────────────── */}
      <section id="about" className="bg-[#e2ecf7] px-6 py-22">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
          <Reveal>
            <div>
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                About Swag Solutions
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                We build practical systems for local businesses that need work to feel simpler.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Based in <strong className="font-semibold text-[#0f2540]">Dambulla, Sri Lanka</strong>,
                Swag Solutions builds websites, custom software, GPoS POS systems, Zenta accounting
                software, and browser tools for businesses across Dambulla, Matale, Sigiriya, Galewela,
                Habarana, Kandy, and islandwide. The goal is not to make a system look complicated —
                the goal is to make your business easier to run and grow.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                In Dambulla?{' '}
                {localPageLinks.map((link, i) => (
                  <React.Fragment key={link.to}>
                    {i > 0 && ' · '}
                    <Link to={link.to} className="font-semibold text-blue-700 underline-offset-4 hover:underline">
                      {link.label}
                    </Link>
                  </React.Fragment>
                ))}
              </p>
              <div className="mt-7 grid gap-3">
                {aboutPoints.map((point) => (
                  <div
                    key={point}
                    className="sea-glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700"
                  >
                    <CheckCircle2 size={17} className="shrink-0 text-teal-600" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SpotlightCard
              tilt
              maxTilt={3}
              spotlightColor="rgba(59, 130, 246, 0.1)"
              className="sea-glass rounded-3xl p-7"
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Technology we use
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-2 text-sm font-semibold text-[#0f2540] shadow-2xs transition-transform hover:-translate-y-0.5"
                  >
                    <Terminal size={14} className="text-blue-600" />
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/80 bg-white/60 p-5">
                  <p className="text-gradient-blue bg-clip-text text-2xl font-black text-transparent">
                    Custom
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    Every build can be adjusted to the customer&apos;s workflow.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/80 bg-white/60 p-5">
                  <p className="text-gradient-emerald bg-clip-text text-2xl font-black text-transparent">
                    Support
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    Setup, training, and improvements can continue after launch.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <CoastalWaveDivider fill="#edf3fa" accent="#f59e0b" className="bg-[#e2ecf7]" />

      {/* ──────────────────── CONTACT SECTION ──────────────────── */}
      <section id="contact" className="bg-gradient-to-b from-[#edf3fa] to-[#dfe9f4] px-6 py-22">
        <Reveal>
          <div className="sea-glass mx-auto max-w-7xl rounded-3xl p-8 md:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex rounded-full bg-amber-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                  Contact
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-4xl">
                  Ready to build something?
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  Send the idea — serving shops and businesses in Dambulla, Central Province, and across Sri Lanka.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`mailto:${CONFIG.contact.email}`}
                  className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold text-[#0f2540] hover:text-blue-700"
                >
                  <Mail size={18} />
                  {CONFIG.contact.email}
                </a>
                <a
                  href={`tel:${CONFIG.contact.phoneDial}`}
                  className="btn-3d-blue btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white"
                >
                  <Phone size={18} />
                  {CONFIG.contact.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${CONFIG.contact.whatsappNumber}?text=${generalWhatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-emerald btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
