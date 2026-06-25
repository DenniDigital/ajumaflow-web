'use client'
import { useState } from 'react'
import { Sparkles } from 'lucide-react'

const APP_URL = 'https://app.ajumaflow.com'

const PLANS = [
  {
    key: 'free',
    name: 'Free',
    price: 0, annualPrice: 0,
    tagline: 'Everything to run your business — free forever',
    features: [
      'Cashbook · Income · Expenses · Recurring invoices',
      'Customers · Leads · Suppliers · Invoices',
      'Stock management · Cash & credit sales',
      'Financial reports · P&L · Balance Sheet · Cashflow',
      '1 user (owner only) · 14-day Pro trial',
    ],
    color: 'stone', popular: false, bestValue: false,
  },
  {
    key: 'starter',
    name: 'Starter',
    price: 49, annualPrice: 490,
    tagline: 'Grow your team and reach customers',
    features: [
      'Everything in Free',
      'Up to 5 staff users',
      'Payroll · SSNIT & PAYE reports',
      'Bulk WhatsApp & SMS campaigns',
      'Quotes · Sales Orders · Multiple branches',
    ],
    color: 'blue', popular: false, bestValue: false,
  },
  {
    key: 'growth',
    name: 'Growth',
    price: 99, annualPrice: 990,
    tagline: 'Add your industry vertical',
    features: [
      'Everything in Starter',
      '1 vertical industry module',
      'Deep workflows for your industry',
    ],
    color: 'brand', popular: true, bestValue: false,
  },
  {
    key: 'business',
    name: 'Business',
    price: 149, annualPrice: 1490,
    tagline: 'Multi-vertical, larger team',
    features: [
      'Everything in Growth',
      'Up to 3 vertical modules',
      'Up to 10 staff users',
    ],
    color: 'violet', popular: false, bestValue: false,
  },
  {
    key: 'pro',
    name: 'Pro',
    price: 199, annualPrice: 1990,
    tagline: 'All modules, unlimited everything',
    features: [
      'Everything in Business',
      'ALL vertical modules unlocked',
      'Unlimited staff users',
      'Dedicated onboarding call',
    ],
    color: 'amber', popular: false, bestValue: true,
  },
]

export default function PricingCards() {
  const [annual, setAnnual] = useState(false)

  return (
    <section className="max-w-6xl mx-auto px-4 pb-16">
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-3 mb-10">
        <span className={`text-sm font-semibold ${!annual ? 'text-[#1A1A17]' : 'text-[#9C9B93]'}`}>
          Monthly
        </span>
        <button
          onClick={() => setAnnual(v => !v)}
          className={`relative w-12 h-6 rounded-full transition-colors
            ${annual ? 'bg-brand-500' : 'bg-stone-200'}`}
          aria-label="Toggle annual billing">
          <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform
            ${annual ? 'left-7' : 'left-1'}`} />
        </button>
        <span className={`text-sm font-semibold ${annual ? 'text-[#1A1A17]' : 'text-[#9C9B93]'}`}>
          Annual
          <span className="ml-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50
                           border border-emerald-200 px-1.5 py-0.5 rounded-full">
            Save 2 months
          </span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {PLANS.map(plan => {
          const price = annual && plan.price > 0 ? plan.annualPrice : plan.price
          const saving = plan.price > 0 ? (plan.price * 12) - plan.annualPrice : 0

          return (
            <div key={plan.key}
              className={`relative rounded-2xl border p-5 flex flex-col
                ${plan.popular
                  ? 'border-brand-400 bg-brand-50 shadow-xl shadow-brand-100/40 scale-[1.02]'
                  : plan.bestValue
                  ? 'border-amber-300 bg-amber-50/30 shadow-lg shadow-amber-100/30'
                  : 'border-stone-100 bg-white shadow-sm'
                }`}>

              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-bold
                                 bg-brand-500 text-white px-3 py-1 rounded-full whitespace-nowrap shadow">
                  MOST POPULAR
                </span>
              )}
              {plan.bestValue && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-bold
                                 bg-amber-500 text-white px-3 py-1 rounded-full whitespace-nowrap
                                 flex items-center gap-1 shadow">
                  <Sparkles size={9} /> BEST VALUE
                </span>
              )}

              <div className="mb-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#9C9B93] mb-1">
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-1">
                  {plan.price === 0 ? (
                    <span className="font-display text-2xl font-bold text-[#1A1A17]">Free</span>
                  ) : (
                    <>
                      <span className="font-display text-2xl font-bold text-[#1A1A17]">
                        GHS {price.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#9C9B93]">
                        {annual ? '/year' : '/mo'}
                      </span>
                    </>
                  )}
                </div>
                {annual && saving > 0 && (
                  <p className="text-[10px] text-emerald-600 font-semibold">
                    Save GHS {saving}/year
                  </p>
                )}
                <p className="text-[11px] text-[#9C9B93] mt-1 leading-tight">{plan.tagline}</p>
              </div>

              <ul className="space-y-2 mb-5 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-1.5 text-xs text-[#1A1A17] leading-relaxed">
                    <span className="text-emerald-600 shrink-0 font-bold mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a href={`${APP_URL}/auth/signup`}
                className={`h-9 rounded-xl text-xs font-bold flex items-center justify-center
                            transition-opacity hover:opacity-90
                  ${plan.popular
                    ? 'bg-brand-500 text-white'
                    : plan.bestValue
                    ? 'bg-amber-500 text-white'
                    : 'bg-stone-100 text-[#1A1A17] hover:bg-stone-200'
                  }`}>
                {plan.price === 0 ? 'Start free' : `Get ${plan.name}`}
              </a>
            </div>
          )
        })}
      </div>

      <p className="text-center text-xs text-[#9C9B93] mt-6">
        All plans include 14-day Pro trial on signup · No credit card required · Cancel anytime
      </p>
    </section>
  )
}
