import Link from 'next/link'

const APP_URL = 'https://app.ajumaflow.com'

const COLS = [
  {
    heading: 'Product',
    links: [
      { href: '/features',            label: 'Features',         external: false },
      { href: '/modules',             label: 'Industry Modules', external: false },
      { href: '/pricing',             label: 'Pricing',          external: false },
      { href: '/compare',             label: 'Compare',          external: false },
    ],
  },
  {
    heading: 'Get started',
    links: [
      { href: `${APP_URL}/auth/signup`, label: 'Create free account', external: true },
      { href: `${APP_URL}/auth/login`,  label: 'Sign in',             external: true },
      { href: '/pricing',               label: 'See all plans',        external: false },
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1A1A17] text-[#9C9B93]">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="sm:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <img src="/icon.svg" alt="AjumaFlow" width={32} height={32} className="rounded-xl" />
              <span className="font-display font-bold text-lg text-[#FAFAF8]">AjumaFlow</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#9C9B93] max-w-xs mb-5">
              Business management software built specifically for Ghana&apos;s small and medium enterprises.
              Invoicing, payroll, stock, and industry workflows — all in one app.
            </p>
            <p className="text-xs text-[#5C5C52] flex items-center gap-1.5">
              🇬🇭 Made in Ghana · by DenniDigital
            </p>
          </div>

          {COLS.map(col => (
            <div key={col.heading}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#FAFAF8]/50 mb-4">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map(l => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href}
                        className="text-sm text-[#9C9B93] hover:text-[#FAFAF8] transition-colors">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href}
                        className="text-sm text-[#9C9B93] hover:text-[#FAFAF8] transition-colors">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10
                        flex flex-col sm:flex-row items-center justify-between gap-4
                        text-xs text-[#5C5C52]">
          <p>© {year} DenniDigital. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-[#9C9B93] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#9C9B93] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
