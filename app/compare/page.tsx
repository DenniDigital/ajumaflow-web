import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/marketing/Nav'
import Footer from '@/components/marketing/Footer'

export const metadata: Metadata = {
  title: 'AjumaFlow vs Wave vs QuickBooks vs Excel — Ghana Business Software Comparison',
  description:
    'Compare AjumaFlow vs Wave Accounting, QuickBooks, and Excel for Ghana businesses. AjumaFlow is the only option with SSNIT, PAYE, industry modules, and WhatsApp campaigns built for Ghana. Free to start.',
  alternates: { canonical: 'https://ajumaflow.com/compare' },
  openGraph: {
    title: 'AjumaFlow vs Wave vs QuickBooks — Which is best for Ghana businesses?',
    description: 'The only comparison built for Ghana: SSNIT compliance, PAYE, GRA invoices, MoMo, industry modules. AjumaFlow starts free — no credit card needed.',
    url: 'https://ajumaflow.com/compare',
  },
}

const APP_URL = 'https://app.ajumaflow.com'

const COMPARE_ROWS = [
  {
    category: 'Pricing',
    rows: [
      { feature: 'Free plan',            ajuma: true,      wave: true,          quickbooks: false,           excel: true         },
      { feature: 'Starting price',       ajuma: 'GHS 0',   wave: '$0 (USD)',    quickbooks: '$30/mo (USD)', excel: '~$10/mo USD'},
      { feature: 'Price in Ghana Cedis', ajuma: '✓ GHS',   wave: '✗ USD only', quickbooks: '✗ USD only',   excel: '✗ USD only' },
    ],
  },
  {
    category: 'Ghana Compliance',
    rows: [
      { feature: 'GRA-compliant invoices (VAT/NHIL/GETFL)', ajuma: true,  wave: false, quickbooks: 'partial', excel: false        },
      { feature: 'SSNIT Schedule 4 reports',                 ajuma: true,  wave: false, quickbooks: false,     excel: false        },
      { feature: 'PAYE with GRA 2025 tax bands',             ajuma: true,  wave: false, quickbooks: false,     excel: false        },
      { feature: 'MoMo payment recording',                   ajuma: true,  wave: false, quickbooks: false,     excel: false        },
      { feature: 'Ghana Cedi (GHS) currency',                ajuma: true,  wave: false, quickbooks: false,     excel: 'Manual'     },
    ],
  },
  {
    category: 'Core Features',
    rows: [
      { feature: 'Invoicing',             ajuma: true,  wave: true,    quickbooks: true,    excel: 'Manual' },
      { feature: 'Cashbook & expenses',   ajuma: true,  wave: true,    quickbooks: true,    excel: 'Manual' },
      { feature: 'Stock management',      ajuma: true,  wave: false,   quickbooks: true,    excel: 'Manual' },
      { feature: 'Customer CRM',          ajuma: true,  wave: false,   quickbooks: true,    excel: 'Manual' },
      { feature: 'Financial reports P&L', ajuma: true,  wave: true,    quickbooks: true,    excel: 'Manual' },
      { feature: 'Payroll',               ajuma: true,  wave: 'Addon', quickbooks: 'Addon', excel: 'Manual' },
      { feature: 'Quotes & sales orders', ajuma: true,  wave: false,   quickbooks: true,    excel: 'Manual' },
    ],
  },
  {
    category: 'Ghana-Specific Tools',
    rows: [
      { feature: 'Bulk WhatsApp campaigns',   ajuma: true,  wave: false,      quickbooks: false,      excel: false  },
      { feature: 'Bulk SMS campaigns',         ajuma: true,  wave: false,      quickbooks: false,      excel: false  },
      { feature: 'Industry-specific modules', ajuma: '21',  wave: false,      quickbooks: false,      excel: false  },
      { feature: 'Mobile-first design',        ajuma: true,  wave: 'partial',  quickbooks: 'partial',  excel: false  },
      { feature: 'Works in Ghana (Paystack)',  ajuma: true,  wave: false,      quickbooks: false,      excel: 'N/A'  },
    ],
  },
]

type CellVal = boolean | string

function CompareCell({ val, highlight }: { val: CellVal; highlight?: boolean }) {
  if (val === true)  return <span className="text-base font-bold text-emerald-600">✓</span>
  if (val === false) return <span className="text-stone-300 text-base">✗</span>
  return (
    <span className={`text-xs font-semibold ${highlight ? 'text-[#1A1A17]' : 'text-[#5C5C52]'}`}>
      {val}
    </span>
  )
}

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] font-body">
      <div className="h-1 w-full"
        style={{ background: 'linear-gradient(90deg,#006B3F 33%,#D4A017 33% 66%,#CE1126 66%)' }} />

      <Nav />

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-4 pt-16 pb-12 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] mb-3">Compare</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1A17] mb-5 leading-tight">
          Why Ghana businesses<br />choose AjumaFlow
        </h1>
        <p className="text-[#5C5C52] text-lg max-w-xl mx-auto">
          Wave and QuickBooks are built for the US market. Excel isn&apos;t built for business at all.
          AjumaFlow is the only option built specifically for Ghana.
        </p>
      </section>

      {/* Quick summary cards */}
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              vs: 'vs Wave Accounting', icon: '⚖️',
              verdict: 'Wave is free but US-only. No SSNIT, no PAYE, no Ghana tax, no MoMo, no industry modules.',
              winner: 'AjumaFlow for Ghana compliance',
            },
            {
              vs: 'vs QuickBooks', icon: '💸',
              verdict: 'QuickBooks starts at $30/month (USD) — over GHS 450/month. No Ghana tax support. Complex for SMEs.',
              winner: 'AjumaFlow for price and simplicity',
            },
            {
              vs: 'vs Excel / Paper', icon: '📋',
              verdict: "Spreadsheets break, get lost, and can't generate SSNIT reports. Manual reconciliation takes hours.",
              winner: 'AjumaFlow for automation',
            },
          ].map(card => (
            <div key={card.vs} className="bg-white rounded-2xl border border-stone-100 p-5 shadow-sm">
              <div className="text-2xl mb-3">{card.icon}</div>
              <h3 className="font-bold text-[#1A1A17] text-sm mb-2">{card.vs}</h3>
              <p className="text-xs text-[#5C5C52] leading-relaxed mb-3">{card.verdict}</p>
              <div className="bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
                <p className="text-[11px] font-bold text-emerald-700">✓ {card.winner}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <h2 className="font-display text-2xl font-bold text-[#1A1A17] text-center mb-8">
          Full feature comparison
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-stone-100 shadow-sm">
          <table className="w-full text-sm bg-white">
            <thead>
              <tr className="border-b-2 border-stone-100">
                <th className="text-left px-5 py-4 font-semibold text-[#5C5C52]">Feature</th>
                <th className="text-center px-4 py-4 bg-brand-50 border-x border-brand-100">
                  <span className="font-bold text-brand-700">AjumaFlow</span>
                  <span className="block text-[9px] font-bold text-emerald-600 mt-0.5">🇬🇭 Ghana-built</span>
                </th>
                <th className="text-center px-4 py-4 font-semibold text-[#5C5C52]">Wave</th>
                <th className="text-center px-4 py-4 font-semibold text-[#5C5C52]">QuickBooks</th>
                <th className="text-center px-4 py-4 font-semibold text-[#5C5C52]">Excel</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(section => (
                <>
                  <tr key={`cat-${section.category}`} className="bg-stone-50 border-y border-stone-100">
                    <td colSpan={5} className="px-5 py-2.5">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#9C9B93]">
                        {section.category}
                      </span>
                    </td>
                  </tr>
                  {section.rows.map((row, i) => (
                    <tr key={row.feature}
                      className={`border-b border-stone-50 last:border-stone-100
                        ${i % 2 === 0 ? 'bg-white' : 'bg-stone-50/30'}`}>
                      <td className="px-5 py-3.5 text-sm text-[#1A1A17] font-medium">{row.feature}</td>
                      <td className="text-center px-4 py-3.5 bg-brand-50/50 border-x border-brand-100/50">
                        <CompareCell val={row.ajuma} highlight />
                      </td>
                      <td className="text-center px-4 py-3.5"><CompareCell val={row.wave} /></td>
                      <td className="text-center px-4 py-3.5"><CompareCell val={row.quickbooks} /></td>
                      <td className="text-center px-4 py-3.5"><CompareCell val={row.excel} /></td>
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20"
        style={{ background: 'linear-gradient(135deg,#006B3F 0%,#004D2C 100%)' }}>
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            The only business app built for Ghana
          </h2>
          <p className="text-emerald-100 mb-8">
            Start free today. SSNIT, PAYE, GRA compliance, and 21 industry modules included.
            No credit card. No US dollars.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href={`${APP_URL}/auth/signup`}
              className="h-12 px-8 rounded-xl font-bold text-[#1A1A17] text-sm
                         transition-opacity hover:opacity-90"
              style={{ background: '#D4A017' }}>
              Start free — no card needed →
            </a>
            <Link href="/pricing"
              className="h-12 px-8 rounded-xl font-semibold text-emerald-100 text-sm
                         border border-emerald-500 hover:bg-emerald-900/30 transition-colors">
              View pricing
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
