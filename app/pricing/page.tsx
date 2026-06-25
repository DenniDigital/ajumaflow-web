import type { Metadata } from 'next'
import Nav from '@/components/marketing/Nav'
import Footer from '@/components/marketing/Footer'
import PricingCards from '@/components/marketing/PricingCards'

export const metadata: Metadata = {
  title: 'Pricing — AjumaFlow Business Software for Ghana',
  description:
    'AjumaFlow pricing starts free forever. Starter GHS 49/month, Growth GHS 99, Business GHS 149, Pro GHS 199. SSNIT, payroll, stock, 21 industry modules. No credit card to start.',
  alternates: { canonical: 'https://ajumaflow.com/pricing' },
  openGraph: {
    title: 'AjumaFlow Pricing — Free forever, paid from GHS 49/month',
    description: 'Transparent pricing for Ghana SMEs. Free plan forever, no credit card. Paid plans from GHS 49/month with payroll, WhatsApp campaigns & industry modules.',
    url: 'https://ajumaflow.com/pricing',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AjumaFlow',
  url: 'https://ajumaflow.com',
  offers: [
    { '@type': 'Offer', name: 'Free',     price: '0',   priceCurrency: 'GHS', description: 'Invoicing, cashbook, stock, CRM, financial reports. 1 user. Free forever.' },
    { '@type': 'Offer', name: 'Starter',  price: '49',  priceCurrency: 'GHS', description: 'Everything Free + 5 staff, payroll, SSNIT/PAYE, WhatsApp/SMS campaigns, quotes, branches.' },
    { '@type': 'Offer', name: 'Growth',   price: '99',  priceCurrency: 'GHS', description: 'Everything Starter + 1 industry module (salon, pharmacy, restaurant, etc.).' },
    { '@type': 'Offer', name: 'Business', price: '149', priceCurrency: 'GHS', description: 'Everything Growth + up to 3 industry modules and 10 staff users.' },
    { '@type': 'Offer', name: 'Pro',      price: '199', priceCurrency: 'GHS', description: 'Everything Business + ALL 21 modules, unlimited staff, dedicated onboarding call.' },
  ],
}

const COMPARE_ROWS = [
  { feature: 'Invoicing & quotes',              free: true,  starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Cashbook & income/expenses',      free: true,  starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Stock management',                free: true,  starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Customers, leads & suppliers',    free: true,  starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'P&L · Balance Sheet · Cashflow', free: true,  starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Recurring invoices',              free: true,  starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Staff users',                     free: '1',   starter: '5',   growth: '5',   business: '10',  pro: '∞'   },
  { feature: 'Payroll + SSNIT & PAYE reports', free: false, starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Bulk WhatsApp & SMS campaigns',  free: false, starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Quotes & sales orders',          free: false, starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Multiple branches',              free: false, starter: true,  growth: true,  business: true,  pro: true  },
  { feature: 'Industry modules',               free: '0',   starter: '0',   growth: '1',   business: '3',   pro: 'All' },
  { feature: 'Dedicated onboarding call',      free: false, starter: false, growth: false, business: false, pro: true  },
]

function Cell({ val }: { val: boolean | string }) {
  if (val === true)  return <span className="text-emerald-600 font-bold text-base">✓</span>
  if (val === false) return <span className="text-stone-300 text-base">—</span>
  return <span className="text-xs font-bold text-[#1A1A17]">{val}</span>
}

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-[#FAFAF8] font-body">
        <div className="h-1 w-full"
          style={{ background: 'linear-gradient(90deg,#006B3F 33%,#D4A017 33% 66%,#CE1126 66%)' }} />

        <Nav />

        {/* Hero */}
        <section className="max-w-3xl mx-auto px-4 pt-16 pb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] mb-3">Pricing</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1A17] mb-4 leading-tight">
            Transparent pricing.<br />No surprises.
          </h1>
          <p className="text-[#5C5C52] text-lg max-w-md mx-auto">
            Start free forever. Upgrade when your business needs more.
            Annual billing saves 2 full months.
          </p>
        </section>

        <PricingCards />

        {/* Feature comparison table */}
        <section className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="font-display text-2xl font-bold text-[#1A1A17] text-center mb-10">
            Full feature comparison
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-stone-100 bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50">
                  <th className="text-left px-5 py-4 font-semibold text-[#5C5C52] w-1/3">Feature</th>
                  {['Free','Starter','Growth','Business','Pro'].map((p, i) => (
                    <th key={p} className={`text-center px-3 py-4 font-bold text-[#1A1A17]
                      ${i === 2 ? 'text-brand-700 bg-brand-50' : ''}`}>
                      {p}
                      {i === 2 && (
                        <span className="block text-[9px] font-bold text-brand-500 uppercase tracking-wide">
                          Popular
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, i) => (
                  <tr key={row.feature}
                    className={`border-b border-stone-50 last:border-0
                      ${i % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'}`}>
                    <td className="px-5 py-3.5 text-[#1A1A17] font-medium">{row.feature}</td>
                    {(['free','starter','growth','business','pro'] as const).map((k, ci) => (
                      <td key={k} className={`text-center px-3 py-3.5
                        ${ci === 2 ? 'bg-brand-50/50' : ''}`}>
                        <Cell val={row[k]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-2xl mx-auto px-4 pb-20">
          <h2 className="font-display text-2xl font-bold text-[#1A1A17] text-center mb-8">
            Pricing FAQ
          </h2>
          <div className="divide-y divide-stone-100">
            {[
              {
                q: 'Is the Free plan really free forever?',
                a: 'Yes. The Free plan has no time limit and no credit card requirement. Core features — invoicing, cashbook, stock, CRM, and financial reports — are free forever.',
              },
              {
                q: 'What does annual billing save?',
                a: 'Annual billing costs 10 months instead of 12 — you get 2 months free every year. Starter: GHS 490/yr (save GHS 98). Growth: GHS 990/yr (save GHS 198). Business: GHS 1,490/yr (save GHS 298). Pro: GHS 1,990/yr (save GHS 398).',
              },
              {
                q: 'Can I change plans at any time?',
                a: 'Yes. Upgrade instantly — your new features activate immediately. Downgrade takes effect at the end of your current billing period.',
              },
              {
                q: 'How is payment processed?',
                a: "Payments are processed by Paystack, Ghana's most trusted payment provider. You can pay by card, MoMo, or bank transfer in Ghana Cedis (GHS).",
              },
            ].map(faq => (
              <details key={faq.q}
                className="group py-5 cursor-pointer [&::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between gap-4 list-none select-none">
                  <span className="font-semibold text-[#1A1A17] text-sm">{faq.q}</span>
                  <span className="shrink-0 text-[#9C9B93] text-xl leading-none
                                   group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-[#5C5C52] leading-relaxed pr-8">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
