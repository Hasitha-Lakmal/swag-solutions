import React from 'react';
import { CONFIG } from '../config';
import SEO from '../components/SEO';
import SchemaMarkup from '../components/SchemaMarkup';
import { assetUrl } from '../utils/assetUrl';
import { CoastalHeroBackdrop, CoastalWaveDivider } from '../components/CoastalDecor';
import { Reveal, SpotlightCard } from '../components/InteractiveUI';
import {
  BarChart3,
  Banknote,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Download,
  FileText,
  HardDriveDownload,
  KeyRound,
  Landmark,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Package,
  ReceiptText,
  RotateCcw,
  ScanBarcode,
  Sparkles,
  Tags,
  Timer,
  Warehouse,
  Wrench,
  ShieldCheck,
  Users,
  WalletCards,
} from 'lucide-react';

// keep in step with the latest release on github.com/Hasitha-Lakmal/zenta-releases
const ZENTA_VERSION = '1.0.21';
const DOWNLOAD_URL = `https://github.com/Hasitha-Lakmal/zenta-releases/releases/download/v${ZENTA_VERSION}/Zenta_${ZENTA_VERSION}_x64-setup.exe`;
const GUIDE_URL = assetUrl('zenta/zenta-guide.pdf');

const contactMessage = encodeURIComponent('Hi, I want to know more about Zenta (Accounts / Plus).');
const whatsappLink = `https://wa.me/${CONFIG.contact.whatsappNumber}?text=${contactMessage}`;

const features = [
  {
    icon: WalletCards,
    title: 'Daily cash and bank',
    desc: 'Income, expenses and transfers for every outlet, cash count and day close, so the cash in the drawer always matches the books.',
  },
  {
    icon: Banknote,
    title: 'Cheques under control',
    desc: 'Issued and received cheques, realise and bounce, undated cheques, search and filters, and bank reconciliation.',
  },
  {
    icon: Users,
    title: 'Suppliers and customers',
    desc: 'Bill-wise payments and receipts, early-payment discounts, payment vouchers, advances, returns with debit and credit notes, bill history, statements and aging.',
  },
  {
    icon: FileText,
    title: 'Invoices and quotations',
    desc: 'Professional invoices, quotations and orders with your logo, outlet address and bank details.',
  },
  {
    icon: BarChart3,
    title: 'True profit and reports',
    desc: 'Profit and loss with stock value, balance sheet, cash flow and daily summary. See the real gross profit, not just sales.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'HR, attendance and payroll',
    desc: 'Attendance by PIN, phone or finger machine with breaks and overtime, leave planner, monthly payroll with EPF and ETF, payslips, staff loans and savings.',
  },
  {
    icon: Landmark,
    title: 'Loans and fixed assets',
    desc: 'Loan and leasing installments split into capital and interest, fixed assets with depreciation, and year-end closing.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Several PCs and outlets',
    desc: 'One PC is the server and starts with Windows; the other PCs connect to it, in the same shop or at a far outlet over the internet.',
  },
  {
    icon: ShieldCheck,
    title: 'Users and audit log',
    desc: 'Admin, manager, cashier or custom users with their own add, edit and delete rights. Every change is recorded.',
  },
  {
    icon: HardDriveDownload,
    title: 'Automatic backups',
    desc: 'Backups every few hours to any folder, including Google Drive or OneDrive, with one-click restore.',
  },
];

// the two editions: one installer, the activation key decides which one runs
const editions = [
  {
    name: 'Zenta Accounts',
    tag: 'Books and payroll',
    desc: 'For shops that bill with another system or by hand and want clean books.',
    points: [
      'Cash, bank, cheques and day close',
      'Suppliers, customers, vouchers and statements',
      'Invoices, quotations and orders',
      'True profit, balance sheet and cash flow',
      'HR, attendance and EPF / ETF payroll',
      'Loans, fixed assets, several outlets',
    ],
  },
  {
    name: 'Zenta Plus',
    tag: 'Accounts + POS + stock',
    desc: 'Everything in Zenta Accounts, with POS billing, stock and stores in the same app. Every bill goes into the books by itself.',
    points: [
      'Fast POS billing with barcode and shortcuts',
      'Stock by batch with expiry, GRN with costs',
      'Several stores, transfers and requests',
      'MRP, wholesale and customer prices',
      'Credit customers, returns and cashier shifts',
      'Sales, stock, purchase and POS check reports',
    ],
    plus: true,
  },
];

const plusFeatures = [
  {
    icon: ScanBarcode,
    title: 'Fast POS billing',
    desc: 'Scan or search, keyboard shortcuts (F1 to F10), hold and recall bills, cash, card, bank, credit or split payment, cash drawer, and bills on 80 mm, 58 mm or A5 in English, Sinhala or both.',
  },
  {
    icon: Tags,
    title: 'MRP, discounts and prices',
    desc: 'Bill at the MRP with the discount in % and rupees, wholesale and customer prices, bill discounts, and discount limits that need a manager above them.',
  },
  {
    icon: Users,
    title: 'Credit customers',
    desc: 'Sell on credit with limits, take payments on old bills from the POS (F10), statements and WhatsApp / SMS reminders.',
  },
  {
    icon: RotateCcw,
    title: 'Returns and cancels',
    desc: 'Goods come back at the cost they went out, money back the way it came, cancels with a reason, and any bill can be viewed or printed again.',
  },
  {
    icon: Package,
    title: 'Stock by batch',
    desc: 'GRN with transport and other costs, FIFO batches, expiry dates with the first to expire sold first, stock counts, and sales before the GRN arrives.',
  },
  {
    icon: Warehouse,
    title: 'Stores and transfers',
    desc: 'Several stores in each outlet, transfers with what was received, requests between stores and issues to departments.',
  },
  {
    icon: Timer,
    title: 'Cashier shifts',
    desc: 'Opening float, cash in and out, X report and day summary with short or over, and a POS checks report of discounts, cancels and bills below cost.',
  },
  {
    icon: Wrench,
    title: 'Serials, warranty and repairs',
    desc: 'Serial and IMEI numbers on bills, warranty claims and replacements, and repair jobs for service counters.',
  },
  {
    icon: ReceiptText,
    title: 'Start the same day',
    desc: 'Bring your items, suppliers and customers in from Excel and start billing the same day.',
  },
];

const suitable = [
  'Agro and hardware shops',
  'Wholesale and distributors',
  'Grocery, retail and mini marts',
  'Phone and electronics shops',
  'Pharmacies',
  'Service businesses',
  'Businesses with several outlets',
];

const steps = [
  'Download and install Zenta on the main PC',
  'Use it free for 14 days with every Zenta Plus feature',
  'Send us the Machine ID shown in Settings',
  'Enter the activation key we send you (Accounts or Plus)',
  'Updates arrive inside the app automatically',
];

const zentaSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Zenta',
  operatingSystem: 'Windows 10, Windows 11',
  applicationCategory: 'BusinessApplication',
  softwareVersion: ZENTA_VERSION,
  downloadUrl: DOWNLOAD_URL,
  description:
    'Zenta by Swag Solutions (Dambulla, Sri Lanka) is a complete Windows accounting, POS and stock system for shops in Dambulla, Matale, Central Province, and across Sri Lanka. Zenta Accounts: cash and bank, cheques, suppliers, customers, invoices, true profit, EPF/ETF payroll, loans, fixed assets and several outlets. Zenta Plus adds POS billing, stock by batch with expiry, stores and transfers.',
  publisher: {
    '@type': 'Organization',
    name: 'Swag Solutions',
    url: 'https://swagsolutions.lk/',
  },
  areaServed: ['Dambulla', 'Matale', 'Sigiriya', 'Galewela', 'Habarana', 'Kandy', 'Sri Lanka'],
};

export default function Zenta() {
  return (
    <div className="bg-[#e8eff7] text-[#0f2540]">
      <SEO
        title="Zenta – Accounts, POS and Stock System for Shops"
        description="Zenta by Swag Solutions: accounts, cheques, suppliers, customers, true profit and EPF/ETF payroll – and with Zenta Plus, POS billing, stock by batch and stores – in one Windows app. 14-day free trial."
        keywords="zenta accounts, zenta plus, pos system sri lanka, pos billing software, inventory software sri lanka, stock management, mrp billing, accounting software sri lanka, payroll software sri lanka, epf etf payroll, attendance system sri lanka, shop accounts system, cheque management software, supplier payment voucher, small business accounting sri lanka"
      />
      <SchemaMarkup schema={zentaSchema} />

      {/* ──────────────────── COASTAL OCEAN HERO (SEAMLESS BEHIND HEADER) ──────────────────── */}
      <section className="relative overflow-hidden px-6 pb-28 pt-32 text-[#0f2540]">
        <CoastalHeroBackdrop tone="blue" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <div className="sea-glass animate-hero-enter mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <BookOpenCheck size={15} />
              Zenta Accounts · Zenta Plus
            </div>
            <h1
              className="animate-hero-enter text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl"
              style={{ animationDelay: '90ms' }}
            >
              Every rupee of your shop,{' '}
              <span className="text-gradient-blue bg-clip-text text-transparent">
                under control.
              </span>
            </h1>
            <p
              className="animate-hero-enter mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
              style={{ animationDelay: '180ms' }}
            >
              Zenta keeps cash, bank, cheques, suppliers, customers, staff salaries and profit in one place.
              Zenta Plus adds POS billing, stock and stores, so every bill goes straight into the books.
              Built by Swag Solutions in Dambulla with a real Sri Lankan shop, for businesses across
              Dambulla, Matale, and Sri Lanka that want to know exactly where every rupee is, every day.
            </p>
            <div
              className="animate-hero-enter mt-9 flex flex-col gap-3.5 sm:flex-row"
              style={{ animationDelay: '280ms' }}
            >
              <a
                href={DOWNLOAD_URL}
                className="btn-3d-blue btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white"
              >
                <Download size={18} />
                Download free trial
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-[#0f2540] hover:text-blue-700"
              >
                <MessageCircle size={18} />
                WhatsApp for a key
              </a>
            </div>
            <div className="animate-hero-enter mt-5" style={{ animationDelay: '340ms' }}>
              <a
                href={GUIDE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 underline-offset-4 transition-colors hover:text-blue-800 hover:underline"
              >
                <FileText size={16} />
                Download the product guide (PDF, 4 pages)
              </a>
            </div>
            <p
              className="animate-hero-enter mt-4 text-sm text-slate-600"
              style={{ animationDelay: '400ms' }}
            >
              Version {ZENTA_VERSION} · Windows 10 / 11 · 14 days free, then lifetime or yearly licence
            </p>
          </div>

          <div className="animate-hero-enter flex justify-center" style={{ animationDelay: '380ms' }}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="animate-ring-slow pointer-events-none absolute -inset-5 rounded-full border border-blue-400/35"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-600 shadow-sm" />
              </div>

              <SpotlightCard
                tilt
                maxTilt={5.5}
                spotlightColor="rgba(59, 130, 246, 0.16)"
                className="sea-glass animate-float-slow relative rounded-3xl p-10 text-center"
              >
                <span className="mx-auto mb-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50/90 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  v{ZENTA_VERSION} Ready
                </span>
                <img
                  src={assetUrl('zenta/zenta-icon.png')}
                  alt="Zenta logo"
                  className="mx-auto h-40 w-40 drop-shadow-md md:h-52 md:w-52"
                />
                <div className="mt-6 text-center">
                  <p className="text-3xl font-black tracking-tight text-[#0f2540]">ZENTA</p>
                  <p className="mt-1 text-sm text-slate-600">by SWAG Solutions</p>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────── TWO EDITIONS ──────────────────── */}
      <section className="bg-[#edf3fa] px-6 pt-22">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                Two editions
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                Just the books, or the whole shop.
              </h2>
              <p className="mt-4 text-slate-600">
                One installer for both. The activation key decides the edition, so you can move from Accounts to Plus
                later without installing again – your data stays as it is.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {editions.map((ed, idx) => (
              <Reveal key={ed.name} delay={idx * 80}>
                <SpotlightCard
                  tilt
                  maxTilt={3}
                  spotlightColor={ed.plus ? 'rgba(16, 185, 129, 0.14)' : 'rgba(37, 99, 235, 0.11)'}
                  className={`sea-glass relative h-full rounded-3xl p-7 ${ed.plus ? 'ring-2 ring-emerald-400/60' : ''}`}
                >
                  {ed.plus && (
                    <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      <Sparkles size={12} /> New
                    </span>
                  )}
                  <p className={`text-xs font-bold uppercase tracking-[0.18em] ${ed.plus ? 'text-emerald-700' : 'text-blue-700'}`}>{ed.tag}</p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#0f2540]">{ed.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{ed.desc}</p>
                  <ul className="mt-5 grid gap-2.5">
                    {ed.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm font-semibold text-slate-700">
                        <CheckCircle2 size={17} className={`mt-0.5 shrink-0 ${ed.plus ? 'text-emerald-600' : 'text-blue-600'}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── ZENTA PLUS: POS AND STOCK ──────────────────── */}
      <section className="bg-[#edf3fa] px-6 pt-22">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 max-w-3xl">
              <span className="inline-flex rounded-full bg-emerald-50/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                Zenta Plus
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                POS billing and stock, straight into the books.
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plusFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title} delay={(idx % 3) * 60}>
                  <SpotlightCard
                    tilt
                    maxTilt={3.5}
                    spotlightColor="rgba(16, 185, 129, 0.12)"
                    className="sea-glass group h-full rounded-3xl p-6"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-700 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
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

      {/* ──────────────────── FEATURES ──────────────────── */}
      <section className="bg-[#edf3fa] px-6 py-22">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 max-w-3xl">
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                In both editions
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540] md:text-5xl">
                Complete accounts, made simple for shop staff.
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title} delay={(idx % 3) * 60}>
                  <SpotlightCard
                    tilt
                    maxTilt={3.5}
                    spotlightColor="rgba(37, 99, 235, 0.11)"
                    className="sea-glass group h-full rounded-3xl p-6"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/12 text-blue-700 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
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

      <CoastalWaveDivider fill="#e2ecf7" accent="#3b82f6" className="bg-[#edf3fa]" />

      {/* ──────────────────── SUITABLE & HOW TO START ──────────────────── */}
      <section className="bg-[#e2ecf7] px-6 py-22">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                Suitable for
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540]">
                Made for real Sri Lankan businesses.
              </h2>
              <div className="mt-7 flex flex-wrap gap-3">
                {suitable.map((s) => (
                  <span
                    key={s}
                    className="sea-glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700"
                  >
                    <CheckCircle2 size={16} className="text-blue-600" />
                    {s}
                  </span>
                ))}
              </div>
              <div className="sea-glass mt-8 flex items-start gap-3.5 rounded-3xl p-5 text-sm leading-7 text-slate-600">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-600/12 text-blue-700">
                  <Building2 size={20} />
                </div>
                <p>
                  Your accounts stay on your own PC and are never sent anywhere, unless you choose a cloud folder for backups. To look after the licence, Zenta only tells us the business name, the PC and the Zenta version.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <span className="sea-glass inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                How to start
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2540]">
                Install today, activate when you are ready.
              </h2>
              <div className="mt-7 grid gap-3">
                {steps.map((step, index) => (
                  <div
                    key={step}
                    className="sea-glass group flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/12 text-sm font-black text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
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

      <CoastalWaveDivider fill="#edf3fa" accent="#f59e0b" className="bg-[#e2ecf7]" />

      {/* ──────────────────── WINDOWS NOTICE & CTA ──────────────────── */}
      <section className="bg-gradient-to-b from-[#edf3fa] to-[#dfe9f4] px-6 py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          <Reveal>
            <div className="rounded-3xl border border-amber-300/70 bg-amber-50/85 p-6 text-sm leading-7 text-amber-950 backdrop-blur-xs">
              <p className="flex items-center gap-2 text-base font-bold">
                <KeyRound size={18} className="text-amber-700" /> Installing on Windows
              </p>
              <p className="mt-2">
                Windows may show “Windows protected your PC” because Zenta is new. Click{' '}
                <b>More info</b> and then <b>Run anyway</b>. Zenta installs for the current user and does not need admin rights.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="sea-glass flex flex-col gap-8 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Get Zenta</p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0f2540]">
                  Want Zenta for your business?
                </h2>
                <p className="mt-3 text-slate-600">
                  Contact Swag Solutions for pricing, activation keys, setup and training.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-blue btn-shine inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-white"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
                <a
                  href={GUIDE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold text-[#0f2540] hover:text-blue-700"
                >
                  <FileText size={18} />
                  Product guide (PDF)
                </a>
                <a
                  href={`mailto:${CONFIG.contact.email}`}
                  className="sea-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold text-[#0f2540] hover:text-blue-700"
                >
                  <Mail size={18} />
                  Email
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
