import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/marketing/Nav'
import Footer from '@/components/marketing/Footer'

export const metadata: Metadata = {
  title: 'Features — AjumaFlow Business Management for Ghana SMEs',
  description:
    'AjumaFlow features: GRA-compliant invoicing, SSNIT/PAYE payroll, real-time stock management, customer CRM, bulk WhatsApp & SMS, financial reports, quotes, sales orders, and 21 industry modules. Built for Ghana.',
  alternates: { canonical: 'https://ajumaflow.com/features' },
  openGraph: {
    title: 'AjumaFlow Features — Full Business Management for Ghana',
    description: 'Every feature Ghana SMEs need: invoicing, payroll, stock, CRM, WhatsApp campaigns, and industry modules. Free forever plan.',
    url: 'https://ajumaflow.com/features',
  },
}

const APP_URL = 'https://app.ajumaflow.com'

const FEATURE_SECTIONS = [
  {
    category: 'Accounting & Finance',
    emoji: '📊',
    desc: 'Complete financial visibility — always up to date, no accountant needed for day-to-day numbers.',
    features: [
      { title: 'Cashbook', desc: 'Record every income and expense in real time. Categorise by type. See your cash position at a glance.', tags: ['Free plan'] },
      { title: 'Profit & Loss Report', desc: 'Automatic P&L generated from your transactions. See gross profit, operating costs, and net profit by period.', tags: ['Free plan'] },
      { title: 'Balance Sheet', desc: 'Assets, liabilities, and equity — always current. Share with your bank or accountant in one tap.', tags: ['Free plan'] },
      { title: 'Cashflow Statement', desc: 'Operating, investing, and financing cashflows. Know exactly when and where money moved.', tags: ['Free plan'] },
    ],
  },
  {
    category: 'Invoicing & Sales',
    emoji: '🧾',
    desc: "Professional invoices that get you paid faster, built to Ghana's GRA standards.",
    features: [
      { title: 'GRA-Compliant Invoices', desc: 'Invoices with VAT (15%), NHIL (2.5%), GETFL (1%), and COVID levy (1%). TIN support. GHS currency.', tags: ['Free plan'] },
      { title: 'Recurring Invoices', desc: 'Set up invoices that repeat weekly, monthly, or quarterly. Auto-generates and notifies customers.', tags: ['Free plan'] },
      { title: 'Quotes & Sales Orders', desc: 'Send a quote, get it approved, convert to a sales order, then invoice — all in one flow.', tags: ['Starter+'] },
      { title: 'Invoice Sharing', desc: 'Share invoices via WhatsApp link, email, or PDF. Customers can pay directly from the invoice link.', tags: ['Free plan'] },
    ],
  },
  {
    category: 'Stock & Inventory',
    emoji: '📦',
    desc: "Real-time inventory across every location. Know what you have, what's low, and what's selling.",
    features: [
      { title: 'Real-Time Inventory', desc: 'Stock levels update instantly with every sale, purchase, and adjustment. No manual counting.', tags: ['Free plan'] },
      { title: 'Low Stock Alerts', desc: 'Set reorder levels per product. Get notified before you run out — never lose a sale to stockout.', tags: ['Free plan'] },
      { title: 'Multiple Branches', desc: 'Track stock separately at each branch or warehouse. Transfer stock between locations.', tags: ['Starter+'] },
      { title: 'Goods & Services Catalogue', desc: 'Manage physical products and service items in one catalogue. Both appear on invoices and reports.', tags: ['Free plan'] },
    ],
  },
  {
    category: 'Payroll & HR',
    emoji: '👥',
    desc: 'Full Ghana payroll compliance — SSNIT, PAYE, and payslips — without the spreadsheet nightmare.',
    features: [
      { title: 'SSNIT Schedule 4 Reports', desc: 'Automatic SSNIT deduction calculation: 13.5% employer + 5.5% employee. Schedule 4 report ready to submit.', tags: ['Starter+'] },
      { title: 'PAYE with GRA 2025 Tax Bands', desc: 'Income tax calculated using the latest GRA tax bands. Tax-inclusive and tax-exclusive gross pay.', tags: ['Starter+'] },
      { title: 'Payslips', desc: 'Generate and share payslips for each staff member. WhatsApp or PDF delivery.', tags: ['Starter+'] },
      { title: 'Staff Roles & Access', desc: 'Add staff with role-based permissions. Control who sees what — cashiers, managers, owners.', tags: ['Starter+'] },
    ],
  },
  {
    category: 'Customers & CRM',
    emoji: '🤝',
    desc: 'Know your customers. Track credit. Follow up leads. Never lose a deal.',
    features: [
      { title: 'Customer Management', desc: 'Full customer profiles with purchase history, credit balance, and outstanding invoices.', tags: ['Free plan'] },
      { title: 'Credit Sales & Balances', desc: 'Record credit sales and track what each customer owes. Send WhatsApp reminders directly.', tags: ['Free plan'] },
      { title: 'Leads CRM', desc: 'Track prospects through your sales pipeline. Convert leads to customers when deals close.', tags: ['Free plan'] },
      { title: 'Supplier Management', desc: 'Manage supplier contacts, purchase history, and what you owe. Track supplier credit.', tags: ['Free plan'] },
    ],
  },
  {
    category: 'Marketing & Campaigns',
    emoji: '📣',
    desc: 'Reach every customer on WhatsApp and SMS — using your own accounts, so you pay zero per message to AjumaFlow.',
    features: [
      { title: 'Bulk WhatsApp Campaigns', desc: 'Send promotions, announcements, or updates to your entire customer list via WhatsApp Business API.', tags: ['Starter+'] },
      { title: 'Bulk SMS Campaigns', desc: 'SMS campaigns via Arkesel, Hubtel, or mNotify — your existing SMS provider. Zero AjumaFlow markup.', tags: ['Starter+'] },
      { title: 'Customer Segmentation', desc: 'Target campaigns by last purchase date, total spend, or custom tag. Send to the right people.', tags: ['Starter+'] },
      { title: 'Campaign History', desc: 'See every campaign sent, delivery counts, and re-run successful campaigns.', tags: ['Starter+'] },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] font-body">
      <div className="h-1 w-full"
        style={{ background: 'linear-gradient(90deg,#006B3F 33%,#D4A017 33% 66%,#CE1126 66%)' }} />

      <Nav />

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-4 pt-16 pb-12 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] mb-3">Features</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1A17] mb-5 leading-tight">
          Every feature your<br />Ghana business needs
        </h1>
        <p className="text-[#5C5C52] text-lg max-w-lg mx-auto mb-8">
          Not a stripped-down app. Not a foreign tool retrofitted for Ghana.
          Built from scratch for how Ghanaian SMEs actually run.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={`${APP_URL}/auth/signup`}
            className="h-11 px-7 rounded-xl font-bold text-white text-sm
                       flex items-center gap-2 transition-opacity hover:opacity-90"
            style={{ background: '#D4A017' }}>
            Start free →
          </a>
          <Link href="/pricing"
            className="h-11 px-7 rounded-xl font-semibold text-[#1A1A17] text-sm
                       border-2 border-stone-200 flex items-center hover:bg-stone-50 transition-colors">
            See pricing
          </Link>
        </div>
      </section>

      {/* Feature sections */}
      <div className="max-w-5xl mx-auto px-4 pb-20 space-y-20">
        {FEATURE_SECTIONS.map(section => (
          <section key={section.category}>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{section.emoji}</span>
              <h2 className="font-display text-2xl font-bold text-[#1A1A17]">{section.category}</h2>
            </div>
            <p className="text-[#5C5C52] mb-8 max-w-2xl">{section.desc}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {section.features.map(f => (
                <div key={f.title}
                  className="bg-white rounded-2xl border border-stone-100 p-5 shadow-sm
                             hover:shadow-md hover:border-brand-200 transition-all">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-[#1A1A17]">{f.title}</h3>
                    <div className="flex gap-1 shrink-0">
                      {f.tags.map(tag => (
                        <span key={tag}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap
                            ${tag === 'Free plan'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-brand-50 text-brand-700 border border-brand-200'
                            }`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#5C5C52] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Industry modules callout */}
        <section className="rounded-2xl bg-brand-50 border border-brand-200 p-8 text-center">
          <div className="text-4xl mb-3">🏭</div>
          <h2 className="font-display text-2xl font-bold text-[#1A1A17] mb-3">
            Plus 21 Industry Modules
          </h2>
          <p className="text-[#5C5C52] max-w-lg mx-auto mb-6">
            On top of all these features, Growth, Business, and Pro plans unlock deep
            industry-specific workflows for salons, pharmacies, restaurants, tailors,
            wholesalers, farmers, contractors, bakeries, and more.
          </p>
          <Link href="/modules"
            className="inline-flex items-center gap-2 h-11 px-7 rounded-xl font-bold
                       bg-brand-500 text-white text-sm transition-opacity hover:opacity-90">
            Explore all 21 modules →
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  )
}
