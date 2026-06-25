import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/marketing/Nav'
import Footer from '@/components/marketing/Footer'

export const metadata: Metadata = {
  title: 'Industry Modules — AjumaFlow for Ghana Businesses',
  description:
    'AjumaFlow has 21 industry-specific modules for Ghana businesses: salon, pharmacy, restaurant, chop bar, repair shop, tailor, wholesaler, farmer, contractor, bakery and more. Each module adds deep workflows designed for your industry.',
  alternates: { canonical: 'https://ajumaflow.com/modules' },
  openGraph: {
    title: '21 Industry Modules — AjumaFlow Ghana Business Software',
    description: 'Deep industry workflows built for Ghana: salons, pharmacies, restaurants, tailors, wholesalers, farmers, contractors, bakeries and 13 more. Start free.',
    url: 'https://ajumaflow.com/modules',
  },
}

const APP_URL = 'https://app.ajumaflow.com'

const CATEGORIES = [
  {
    name: 'Retail',
    modules: [
      { key: 'kiosk',         emoji: '🏪', label: 'General Shop',     desc: 'Quick sales, daily till reconciliation, and product catalogue. Perfect for provisions shops, hardware stores, and any retail counter.', features: ['Quick sale POS', 'Daily till & cash reconciliation', 'Product catalogue', 'Credit sales tracking'], ghana: 'Built for the Ghanaian kiosk owner managing cash, MoMo, and credit sales every day.' },
      { key: 'fashion_store', emoji: '👗', label: 'Fashion Store',     desc: 'Products by size and colour variant. Layaway payments. Stock tracking for apparel businesses.', features: ['Size & colour variants', 'Layaway / deposit payments', 'Stock POS', 'Supplier invoices'], ghana: 'Track Kente styles, fabric variants, and layaway customers without Excel.' },
      { key: 'pharmacy',      emoji: '💊', label: 'Pharmacy',          desc: 'Batch and expiry date tracking with FEFO dispensing. Prescription item management. Ghana pharmacy workflow.', features: ['Batch & expiry tracking', 'FEFO dispensing', 'Prescription items', 'Supplier purchases & debt'], ghana: 'Ghana FDA-aware workflows for community pharmacies and health centres.' },
      { key: 'spare_parts',   emoji: '🔩', label: 'Spare Parts',       desc: "Parts catalogue with vehicle/model compatibility. Supplier debt tracking for auto spare parts shops.", features: ['Parts catalogue', 'Supplier debt tracking', 'POS sales', 'Low stock alerts'], ghana: 'Built for Suame Magazine and auto parts dealers across Ghana.' },
      { key: 'electronics',   emoji: '📱', label: 'Electronics Shop',  desc: 'Serial number and IMEI tracking. Warranty management. Accessories and devices in one system.', features: ['Serial / IMEI tracking', 'Warranty claims', 'Accessories POS', 'Repair referrals'], ghana: 'Track every phone and device by IMEI — no more warranty disputes.' },
    ],
  },
  {
    name: 'Service',
    modules: [
      { key: 'salon',        emoji: '💈', label: 'Salon Suite',      desc: 'Appointment booking, service menu management, and stylist performance tracking. For salons, barbershops, and beauty studios.', features: ['Appointment calendar', 'Service menu & pricing', 'Stylist commissions', 'Client history'], ghana: "Ghana's salons run on trust and regulars — track every client, every visit." },
      { key: 'repair_shop',  emoji: '🔧', label: 'Repair Shop',      desc: 'Repair tickets from customer intake to collection. Parts fitted at cost, billed at price. Labour and profit per job.', features: ['Job ticket system', 'Parts cost vs. sell price', 'Labour billing', 'Profit per job report'], ghana: 'Track every phone, laptop, or appliance repair from drop-off to pickup.' },
      { key: 'laundry',      emoji: '👕', label: 'Laundry',          desc: 'Tickets from drop-off to collection. Express orders, overdue alerts, and deposit management for laundry businesses.', features: ['Drop-off tickets', 'Collection status', 'Overdue alerts', 'Express pricing'], ghana: "Perfect for Accra's growing laundry and dry-cleaning businesses." },
      { key: 'contractor',   emoji: '🔨', label: 'Jobs & Projects',  desc: 'Job management with materials cost tracking. For contractors, builders, plumbers, and electricians.', features: ['Job cards & scheduling', 'Materials store', 'Cost vs. budget tracking', 'Client invoicing'], ghana: 'Track every building job, materials purchase, and labour cost in one place.' },
      { key: 'tailor',       emoji: '🧵', label: 'Tailor Studio',    desc: 'Customer orders with measurement profiles. Fabric tracking. Delivery date management for tailors and seamstresses.', features: ['Order management', 'Customer measurements', 'Fabric store', 'Delivery tracking'], ghana: "Keep every customer's measurements on file. Never re-measure twice." },
    ],
  },
  {
    name: 'Distribution & Trade',
    modules: [
      { key: 'wholesaler',   emoji: '📦', label: 'Wholesaler',       desc: 'Bulk orders on credit. Accounts receivable and collections. Aged debt reports for wholesale businesses.', features: ['Bulk order management', 'Credit accounts & AR', 'Collection tracking', 'Aged debt report'], ghana: "Built for Kumasi Central Market, Kaneshie, and Ghana's wholesale distributors." },
      { key: 'distributor',  emoji: '🚚', label: 'FMCG Distributor', desc: 'Delivery orders with route management. Client accounts receivable and collection tracking.', features: ['Delivery order routing', 'Client AR', 'Collection management', 'Outstanding balance reports'], ghana: 'Track deliveries to retailers across your distribution territory.' },
      { key: 'market',       emoji: '🛒', label: 'Trade Merchant',   desc: 'Trading day records, bulk sales to multiple buyers, and market operations for market traders.', features: ['Trading day records', 'Bulk buyer sales', 'Market income tracking', 'Daily takings'], ghana: 'For traders at Makola, Kejetia, and markets across Ghana.' },
    ],
  },
  {
    name: 'Food & Beverage',
    modules: [
      { key: 'restaurant', emoji: '🍽️', label: 'Restaurant', desc: 'Full restaurant POS: floor plans, table service, kitchen display orders, bills, service charge, and tips.', features: ['Table & floor management', 'Kitchen display system', 'Bills & service charge', 'Tips tracking'], ghana: 'From Accra fine dining to Tamale local restaurants — proper table service POS.' },
      { key: 'chop_bar',   emoji: '🍲', label: 'Chop Bar',   desc: 'Daily sales tracking, menu management, and waste logging for chop bars and local food businesses.', features: ['Daily sales by dish', 'Menu management', 'Waste log', 'Daily income report'], ghana: "Built for Ghana's most beloved institution — the chop bar." },
      { key: 'bakery',     emoji: '🥐', label: 'Bakery',     desc: 'Production batch tracking, recipe management, custom cake orders, and counter POS for bakeries.', features: ['Production batches', 'Recipe costing', 'Custom cake orders', 'Counter POS'], ghana: 'Track every batch of bread and every custom cake order with profit per batch.' },
    ],
  },
  {
    name: 'Agriculture',
    modules: [
      { key: 'farmer', emoji: '🌾', label: 'Farmer', desc: 'Farm income and expense tracking by season. Input cost management. Offtaker invoicing and payment collection.', features: ['Season tracking', 'Farm input costs', 'Offtaker invoices', 'Harvest income records'], ghana: 'Track cocoa, maize, cassava, or any crop — from planting cost to offtaker payment.' },
    ],
  },
  {
    name: 'Manufacturing',
    modules: [
      { key: 'manufacturing', emoji: '🏭', label: 'Manufacturing',   desc: 'Job shop management, production batch tracking, material consumption, and output recording.', features: ['Job shop tracking', 'Production batches', 'Material consumption', 'Output recording'], ghana: 'For SME manufacturers from garment factories to soap producers.' },
      { key: 'food_producer', emoji: '🏺', label: 'Food Producer',   desc: 'Retailer orders, cost of goods sold tracking, accounts receivable, and invoicing for packaged food producers.', features: ['Retailer order management', 'COGS tracking', 'AR & collections', 'Batch invoicing'], ghana: "For Ghana's growing packaged food producers selling to supermarkets and distributors." },
      { key: 'bindery',       emoji: '📚', label: 'Bindery',         desc: 'Binding job management, client accounts receivable, material cost tracking, and invoice generation.', features: ['Job management', 'Client AR', 'Material costs', 'Job invoicing'], ghana: 'For print shops and binderies supplying schools, businesses, and government.' },
      { key: 'publishing',    emoji: '📖', label: 'Book Production', desc: 'Bookshop and school supply orders, print cost of goods, accounts receivable, and invoicing.', features: ['School supply orders', 'Print COGS', 'Retailer AR', 'Order invoicing'], ghana: "For educational publishers and book suppliers serving Ghana's schools." },
    ],
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AjumaFlow Industry Modules',
  description: 'Industry-specific business management modules for Ghana SMEs',
  numberOfItems: 21,
  itemListElement: CATEGORIES.flatMap((cat, ci) =>
    cat.modules.map((m, mi) => ({
      '@type': 'ListItem',
      position: ci * 10 + mi + 1,
      name: m.label,
      description: m.desc,
    }))
  ),
}

export default function ModulesPage() {
  const total = CATEGORIES.reduce((s, c) => s + c.modules.length, 0)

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
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4A017] mb-3">
            {total} industry modules
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1A1A17] mb-5 leading-tight">
            Deep workflows for<br />your specific business
          </h1>
          <p className="text-[#5C5C52] text-lg max-w-lg mx-auto mb-8">
            Not generic screens you have to adapt. Each module is designed from the ground up
            for how that specific industry operates in Ghana.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-[#5C5C52] bg-white
                          border border-stone-100 rounded-full px-4 py-2 shadow-sm">
            <span>Available on</span>
            <span className="font-bold text-brand-600">Growth · Business · Pro</span>
            <span>plans from GHS 99/mo</span>
          </div>
        </section>

        {/* Module categories */}
        <div className="max-w-5xl mx-auto px-4 pb-20 space-y-16">
          {CATEGORIES.map(cat => (
            <section key={cat.name}>
              <div className="flex items-center gap-3 mb-7">
                <h2 className="font-display text-xl font-bold text-[#1A1A17]">{cat.name}</h2>
                <span className="text-xs font-bold text-[#9C9B93] bg-stone-100
                                 px-2.5 py-1 rounded-full">
                  {cat.modules.length} module{cat.modules.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cat.modules.map(m => (
                  <div key={m.key}
                    className="bg-white rounded-2xl border border-stone-100 p-6 shadow-sm
                               hover:shadow-md hover:border-brand-200 transition-all">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-3xl shrink-0">{m.emoji}</span>
                      <div>
                        <h3 className="font-bold text-[#1A1A17] mb-1">{m.label}</h3>
                        <p className="text-sm text-[#5C5C52] leading-relaxed">{m.desc}</p>
                      </div>
                    </div>
                    <ul className="grid grid-cols-2 gap-1.5 mb-4">
                      {m.features.map(f => (
                        <li key={f} className="flex items-start gap-1.5 text-xs text-[#5C5C52]">
                          <span className="text-emerald-600 font-bold shrink-0">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5">
                      <p className="text-xs text-[#5C5C52] leading-relaxed">
                        <span className="font-semibold text-amber-700">🇬🇭 Ghana context: </span>
                        {m.ghana}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* CTA */}
        <section className="py-20"
          style={{ background: 'linear-gradient(135deg,#006B3F 0%,#004D2C 100%)' }}>
          <div className="max-w-xl mx-auto px-4 text-center">
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Start with the module that fits your business
            </h2>
            <p className="text-emerald-100 mb-8">
              Create your free account and pick your industry module during setup.
              Upgrade to Growth, Business, or Pro to unlock it.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={`${APP_URL}/auth/signup`}
                className="h-12 px-8 rounded-xl font-bold text-[#1A1A17] text-sm
                           transition-opacity hover:opacity-90"
                style={{ background: '#D4A017' }}>
                Start free — choose your module →
              </a>
              <Link href="/pricing"
                className="h-12 px-8 rounded-xl font-semibold text-emerald-100 text-sm
                           border border-emerald-500 hover:bg-emerald-900/30 transition-colors">
                See pricing
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
