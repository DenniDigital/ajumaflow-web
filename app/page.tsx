import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/marketing/Nav'
import Footer from '@/components/marketing/Footer'

export const metadata: Metadata = {
  title: 'AjumaFlow — Business Management Software for Ghana SMEs',
  description:
    'Free invoicing, payroll, stock management and 21 industry-specific modules built for Ghana. SSNIT, PAYE, GRA-compliant. Start free today — no credit card needed.',
  openGraph: {
    title: 'AjumaFlow — Business Management Software for Ghana SMEs',
    description:
      'Free invoicing, payroll, stock management and 21 industry-specific modules. SSNIT & GRA-compliant. Built for Ghana.',
    url: 'https://ajumaflow.com',
    siteName: 'AjumaFlow',
    locale: 'en_GH',
    type: 'website',
  },
  alternates: { canonical: 'https://ajumaflow.com' },
}

const APP_URL = 'https://app.ajumaflow.com'

const FEATURES = [
  {
    icon: '🧾',
    title: 'Professional Invoicing',
    desc: 'GRA-compliant invoices with VAT, NHIL, GETFL. Send by WhatsApp, email, or link in seconds.',
  },
  {
    icon: '📊',
    title: 'Cashbook & Reports',
    desc: 'Profit & Loss, Balance Sheet, Cashflow — always up to date. Know your numbers, always.',
  },
  {
    icon: '📦',
    title: 'Stock Management',
    desc: 'Real-time inventory. Low stock alerts. Track movement across multiple branches.',
  },
  {
    icon: '👥',
    title: 'Payroll & Staff',
    desc: 'SSNIT Schedule 4 reports. PAYE with GRA 2025 tax bands. Payslips in one click.',
  },
  {
    icon: '🤝',
    title: 'Customers & CRM',
    desc: 'Manage customers, track credit balances, follow up leads. Never lose a sale.',
  },
  {
    icon: '📣',
    title: 'WhatsApp & SMS Campaigns',
    desc: 'Send bulk promotions to your entire customer list. Uses your own WhatsApp Business account.',
  },
  {
    icon: '📋',
    title: 'Quotes & Sales Orders',
    desc: 'Win jobs before they start. Convert quotes to invoices in one tap.',
  },
  {
    icon: '🏭',
    title: '21 Industry Modules',
    desc: 'Deep workflows for salons, pharmacies, restaurants, tailors, contractors, and more.',
  },
]

const PAIN_POINTS = [
  {
    icon: '📑',
    pain: 'Paper receipt books that get lost or wet',
    fix: 'Every sale, every expense — captured on your phone in real time',
  },
  {
    icon: '📊',
    pain: 'Excel spreadsheets that take hours to reconcile',
    fix: 'Automatic P&L, Balance Sheet and Cashflow with zero manual entry',
  },
  {
    icon: '🏛️',
    pain: 'Tax season chaos — SSNIT, PAYE, VAT confusion',
    fix: 'GRA-compliant invoices and SSNIT reports generated automatically',
  },
]

const MODULE_PREVIEW = [
  { emoji: '💈', label: 'Salon Suite',   desc: 'Appointments, services & stylists' },
  { emoji: '💊', label: 'Pharmacy',      desc: 'Batch, expiry & FEFO dispensing'   },
  { emoji: '🍽️', label: 'Restaurant',    desc: 'Tables, kitchen display & bills'   },
  { emoji: '🔧', label: 'Repair Shop',   desc: 'Tickets from intake to pickup'     },
  { emoji: '📦', label: 'Wholesaler',    desc: 'Bulk orders, AR & collections'     },
  { emoji: '🧵', label: 'Tailor Studio', desc: 'Orders, measurements & fabric'     },
  { emoji: '🌾', label: 'Farmer',        desc: 'Seasons, inputs & offtakers'       },
  { emoji: '🥐', label: 'Bakery',        desc: 'Batches, recipes & counter POS'    },
]

const FAQS = [
  {
    q: 'Is AjumaFlow really free?',
    a: 'Yes. The Free plan is free forever — invoicing, cashbook, stock, CRM, and full financial reports with no time limit. No credit card required to sign up. Paid plans start at GHS 49/month.',
  },
  {
    q: 'Does AjumaFlow handle SSNIT and PAYE?',
    a: 'Yes. The Starter plan and above includes full payroll: SSNIT Schedule 4 reports (13.5% employer + 5.5% employee), and PAYE calculations using the GRA 2025 tax bands. Payslips are generated automatically.',
  },
  {
    q: 'Can I use AjumaFlow on my phone?',
    a: 'Yes — AjumaFlow is mobile-first. It works on any Android or iPhone browser, no app download needed. Many Ghana business owners run their whole business from their phone.',
  },
  {
    q: 'What are the industry modules?',
    a: 'Modules are deep industry-specific workflows added on top of the core platform. There are 21 modules covering salons, pharmacies, restaurants, chop bars, repair shops, tailors, wholesalers, farmers, contractors, bakeries, and more. Each module has screens and reports built for that specific business type.',
  },
  {
    q: 'How does WhatsApp and SMS marketing work?',
    a: 'AjumaFlow connects to your own WhatsApp Business API account and SMS provider. You send bulk campaigns to your customer list directly from the app. Because you use your own credentials, AjumaFlow charges zero per-message fees — you only pay your carrier.',
  },
  {
    q: 'Is my data safe?',
    a: "Yes. AjumaFlow is built on Supabase (enterprise Postgres), hosted on Vercel with global CDN, and uses row-level security so each business can only ever see its own data. Payments are processed by Paystack, Ghana's most trusted payment provider.",
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'AjumaFlow',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      url: 'https://ajumaflow.com',
      description:
        'Business management software for Ghana SMEs. Invoicing, payroll, stock, CRM and 21 industry modules. GRA-compliant, SSNIT/PAYE ready. Free forever plan.',
      offers: [
        { '@type': 'Offer', price: '0',   priceCurrency: 'GHS', name: 'Free'     },
        { '@type': 'Offer', price: '49',  priceCurrency: 'GHS', name: 'Starter'  },
        { '@type': 'Offer', price: '99',  priceCurrency: 'GHS', name: 'Growth'   },
        { '@type': 'Offer', price: '149', priceCurrency: 'GHS', name: 'Business' },
        { '@type': 'Offer', price: '199', priceCurrency: 'GHS', name: 'Pro'      },
      ],
      creator: { '@type': 'Organization', name: 'DenniDigital', addressCountry: 'GH' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-[#FAFAF8] font-body">

        {/* Ghana kente stripe */}
        <div className="h-1 w-full"
          style={{ background: 'linear-gradient(90deg,#006B3F 33%,#D4A017 33% 66%,#CE1126 66%)' }} />

        <Nav />

        {/* ── HERO ── */}
        <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
                          bg-emerald-50 border border-emerald-200 text-xs font-semibold
                          text-emerald-700 mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            🇬🇭 Built for Ghana SMEs
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold
                         text-[#1A1A17] leading-[1.1] max-w-2xl mx-auto mb-5">
            Run your Ghana business{' '}
            <span className="relative whitespace-nowrap inline-block">
              <span className="relative z-10">like a pro</span>
              <span className="absolute inset-x-0 bottom-1 h-3 bg-brand-200/60 -z-0 rounded" />
            </span>
          </h1>

          <p className="text-[#5C5C52] text-xl max-w-lg mx-auto mb-10 leading-relaxed">
            Invoicing · Stock · Payroll · Industry modules — one app built for how Ghana
            businesses actually work. Free forever, no credit card needed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <a href={`${APP_URL}/auth/signup`}
              className="w-full sm:w-auto h-14 px-9 rounded-xl font-bold text-white text-base
                         flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
              style={{ background: '#D4A017' }}>
              Start for free
              <span aria-hidden className="text-lg">→</span>
            </a>
            <Link href="/pricing"
              className="w-full sm:w-auto h-14 px-9 rounded-xl font-semibold text-[#1A1A17]
                         text-base border-2 border-stone-200 flex items-center justify-center
                         hover:border-stone-300 hover:bg-stone-50 transition-all">
              See pricing
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1
                          text-xs text-[#9C9B93] font-medium">
            <span>✓ Free plan forever</span>
            <span>✓ No credit card</span>
            <span>✓ GRA &amp; SSNIT compliant</span>
            <span>✓ 14-day Pro trial on signup</span>
          </div>
        </section>

        {/* ── DASHBOARD PREVIEW ── */}
        <section className="max-w-5xl mx-auto px-4 pb-20">
          <div className="rounded-2xl border border-stone-200 bg-white shadow-xl overflow-hidden">
            <div className="bg-stone-100 px-4 py-3 flex items-center gap-2 border-b border-stone-200">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-[#9C9B93] font-mono">app.ajumaflow.com/dashboard</span>
            </div>
            <div className="p-5 bg-[#FAFAF8]">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Today's Sales",  value: 'GHS 4,820',  sub: '+12% vs yesterday',    color: 'text-emerald-600' },
                  { label: 'Outstanding',    value: 'GHS 12,400', sub: '8 invoices pending',   color: 'text-amber-600'  },
                  { label: 'Stock Items',    value: '247',        sub: '3 low stock alerts',   color: 'text-blue-600'   },
                  { label: 'Staff Payroll',  value: '6',          sub: 'Next run: Fri 27 Jun', color: 'text-violet-600' },
                ].map(card => (
                  <div key={card.label}
                    className="bg-white rounded-xl border border-stone-100 px-4 py-3.5 shadow-sm">
                    <p className="text-[10px] font-semibold text-[#9C9B93] uppercase tracking-wide mb-1">
                      {card.label}
                    </p>
                    <p className={`text-lg font-bold ${card.color} font-display`}>{card.value}</p>
                    <p className="text-[10px] text-[#9C9B93] mt-0.5">{card.sub}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl border border-stone-100 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1A1A17]">Recent Invoices</span>
                  <span className="text-[10px] text-brand-600 font-semibold">View all</span>
                </div>
                {[
                  { name: 'Abena Supplies Ltd', amount: 'GHS 2,400', status: 'Paid',    dot: 'bg-emerald-500' },
                  { name: 'Kwame Retail Hub',   amount: 'GHS 1,150', status: 'Pending', dot: 'bg-amber-500'  },
                  { name: 'Ama Fashion House',  amount: 'GHS 890',   status: 'Overdue', dot: 'bg-red-500'    },
                ].map(row => (
                  <div key={row.name}
                    className="flex items-center justify-between px-4 py-3
                               border-b border-stone-50 last:border-0">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${row.dot}`} />
                      <span className="text-xs font-medium text-[#1A1A17] truncate">{row.name}</span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0 ml-4">
                      <span className="text-xs font-semibold text-[#1A1A17]">{row.amount}</span>
                      <span className="text-[10px] font-medium text-[#9C9B93]">{row.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PAIN POINTS ── */}
        <section className="bg-white border-y border-stone-100 py-20">
          <div className="max-w-5xl mx-auto px-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] text-center mb-3">
              Sound familiar?
            </p>
            <h2 className="font-display text-3xl font-bold text-[#1A1A17] text-center mb-12">
              Ghana businesses deserve better tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAIN_POINTS.map(p => (
                <div key={p.pain} className="rounded-2xl border border-stone-100 p-6 bg-[#FAFAF8]">
                  <div className="text-3xl mb-4">{p.icon}</div>
                  <p className="text-sm font-semibold text-[#CE1126] mb-3 line-through decoration-1">
                    {p.pain}
                  </p>
                  <p className="text-sm text-[#1A1A17] font-medium leading-relaxed">
                    ✓ {p.fix}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="max-w-5xl mx-auto px-4 py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] text-center mb-3">
            The complete platform
          </p>
          <h2 className="font-display text-3xl font-bold text-[#1A1A17] text-center mb-4">
            Everything your business needs
          </h2>
          <p className="text-[#5C5C52] text-center mb-12 max-w-lg mx-auto">
            Not a stripped-down &quot;lite&quot; version. Every core feature, free forever.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(f => (
              <div key={f.title}
                className="bg-white rounded-2xl border border-stone-100 p-5 shadow-sm
                           hover:shadow-md hover:border-brand-200 transition-all group">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-[#1A1A17] text-sm mb-2 group-hover:text-brand-700 transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs text-[#9C9B93] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/features"
              className="text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors">
              See all features →
            </Link>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="bg-white border-y border-stone-100 py-20">
          <div className="max-w-4xl mx-auto px-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] text-center mb-3">
              Up and running in minutes
            </p>
            <h2 className="font-display text-3xl font-bold text-[#1A1A17] text-center mb-14">
              Three steps to a better business
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { step: '01', title: 'Create your free account', desc: 'Sign up with your phone number or email. No credit card. 30 seconds.' },
                { step: '02', title: 'Set up your business',     desc: 'Add your business name, choose your industry module, and import your products.' },
                { step: '03', title: 'Invite your team',         desc: 'Add staff with role-based access. Everyone works from the same live data.' },
              ].map(s => (
                <div key={s.step} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-700 font-display
                                  font-bold text-sm flex items-center justify-center mx-auto mb-4">
                    {s.step}
                  </div>
                  <h3 className="font-semibold text-[#1A1A17] mb-2">{s.title}</h3>
                  <p className="text-sm text-[#9C9B93] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INDUSTRY MODULES ── */}
        <section className="max-w-5xl mx-auto px-4 py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] text-center mb-3">
            21 industry modules
          </p>
          <h2 className="font-display text-3xl font-bold text-[#1A1A17] text-center mb-4">
            Built for your specific business
          </h2>
          <p className="text-[#5C5C52] text-center mb-12 max-w-lg mx-auto">
            Not generic software you have to bend to fit. Deep workflows designed for
            exactly how your industry works in Ghana.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {MODULE_PREVIEW.map(m => (
              <div key={m.label}
                className="bg-white rounded-2xl border border-stone-100 p-4 shadow-sm
                           hover:shadow-md hover:border-brand-200 transition-all group cursor-default">
                <div className="text-2xl mb-2">{m.emoji}</div>
                <p className="text-sm font-semibold text-[#1A1A17] mb-1 group-hover:text-brand-700 transition-colors">
                  {m.label}
                </p>
                <p className="text-xs text-[#9C9B93]">{m.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/modules"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl font-semibold
                         text-sm border-2 border-stone-200 text-[#1A1A17]
                         hover:border-brand-300 hover:bg-brand-50 transition-all">
              See all 21 industry modules →
            </Link>
          </div>
        </section>

        {/* ── PRICING SNAPSHOT ── */}
        <section className="bg-white border-y border-stone-100 py-20">
          <div className="max-w-5xl mx-auto px-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] text-center mb-3">
              Transparent pricing
            </p>
            <h2 className="font-display text-3xl font-bold text-[#1A1A17] text-center mb-4">
              Start free. Grow when you&apos;re ready.
            </h2>
            <p className="text-[#5C5C52] text-center mb-12 max-w-md mx-auto">
              No surprise charges. No feature locked behind a sales call.
              Annual billing saves you 2 months.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  name: 'Free', price: 'GHS 0', per: 'forever',
                  badge: null, highlight: false,
                  features: ['Invoicing & cashbook', 'Stock management', 'Customers & CRM', 'Financial reports', '1 user (owner)'],
                },
                {
                  name: 'Starter', price: 'GHS 49', per: '/month',
                  badge: null, highlight: false,
                  features: ['Everything in Free', 'Up to 5 staff', 'Payroll + SSNIT & PAYE', 'Bulk WhatsApp & SMS', 'Quotes & sales orders'],
                },
                {
                  name: 'Growth', price: 'GHS 99', per: '/month',
                  badge: 'MOST POPULAR', highlight: true,
                  features: ['Everything in Starter', '1 industry module', 'Deep industry workflows', 'Salon, pharmacy & more'],
                },
              ].map(plan => (
                <div key={plan.name}
                  className={`rounded-2xl border p-6 flex flex-col relative
                    ${plan.highlight
                      ? 'border-brand-400 bg-brand-50 shadow-lg shadow-brand-100/40'
                      : 'border-stone-100 bg-[#FAFAF8]'
                    }`}>
                  {plan.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px]
                                     font-bold bg-brand-500 text-white px-3 py-1 rounded-full
                                     whitespace-nowrap shadow-sm">
                      {plan.badge}
                    </span>
                  )}
                  <div className="mb-5">
                    <p className="text-sm font-semibold text-[#5C5C52] mb-1">{plan.name}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-3xl font-bold text-[#1A1A17]">{plan.price}</span>
                      <span className="text-sm text-[#9C9B93]">{plan.per}</span>
                    </div>
                  </div>
                  <ul className="space-y-2.5 mb-7 flex-1">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-[#1A1A17]">
                        <span className="text-emerald-600 shrink-0 mt-0.5 font-bold">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href={`${APP_URL}/auth/signup`}
                    className={`h-10 rounded-xl text-sm font-bold flex items-center justify-center
                                transition-opacity hover:opacity-90
                      ${plan.highlight
                        ? 'bg-brand-500 text-white'
                        : 'bg-white border border-stone-200 text-[#1A1A17]'
                      }`}>
                    {plan.name === 'Free' ? 'Start for free' : `Start on ${plan.name}`}
                  </a>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/pricing"
                className="text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors">
                See all 5 plans including Business &amp; Pro →
              </Link>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="max-w-3xl mx-auto px-4 py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] text-center mb-3">
            Common questions
          </p>
          <h2 className="font-display text-3xl font-bold text-[#1A1A17] text-center mb-12">
            Everything you need to know
          </h2>

          <div className="divide-y divide-stone-100">
            {FAQS.map(faq => (
              <details key={faq.q}
                className="group py-5 cursor-pointer [&::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between gap-4 select-none list-none">
                  <span className="font-semibold text-[#1A1A17] text-sm leading-snug">{faq.q}</span>
                  <span className="shrink-0 text-[#9C9B93] text-xl leading-none
                                   group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <p className="mt-3 text-sm text-[#5C5C52] leading-relaxed pr-8">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className="py-24"
          style={{ background: 'linear-gradient(135deg,#006B3F 0%,#004D2C 100%)' }}>
          <div className="max-w-xl mx-auto px-4 text-center">
            <h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">
              Your business deserves proper tools
            </h2>
            <p className="text-emerald-100 text-lg mb-10 leading-relaxed">
              Join Ghana businesses using AjumaFlow to run smarter.
              Free forever, no credit card, up in 30 seconds.
            </p>
            <a href={`${APP_URL}/auth/signup`}
              className="inline-flex items-center gap-2 h-14 px-10 rounded-xl
                         font-bold text-[#1A1A17] text-base transition-opacity hover:opacity-90"
              style={{ background: '#D4A017' }}>
              Create your free account
              <span aria-hidden className="text-lg">→</span>
            </a>
            <p className="text-emerald-200/70 text-xs mt-5">
              Sign up with email or phone number · 14-day Pro trial included
            </p>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
