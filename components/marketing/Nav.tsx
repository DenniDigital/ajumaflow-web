'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const APP_URL = 'https://app.ajumaflow.com'

const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/modules',  label: 'Modules'  },
  { href: '/pricing',  label: 'Pricing'  },
  { href: '/compare',  label: 'Compare'  },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/icon.svg" alt="AjumaFlow" width={32} height={32} className="rounded-xl" />
          <span className="font-display font-bold text-lg text-[#1A1A17]">AjumaFlow</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href}
              className="h-9 px-4 rounded-lg text-sm font-medium text-[#5C5C52]
                         hover:text-[#1A1A17] hover:bg-stone-100 transition-colors flex items-center">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2">
          <a href={`${APP_URL}/auth/login`}
            className="h-9 px-4 rounded-lg text-sm font-semibold text-[#5C5C52]
                       hover:bg-stone-100 transition-colors flex items-center">
            Sign in
          </a>
          <a href={`${APP_URL}/auth/signup`}
            className="h-9 px-5 rounded-lg text-sm font-bold text-white
                       flex items-center gap-1.5 transition-opacity hover:opacity-90"
            style={{ background: '#D4A017' }}>
            Start free
            <span aria-hidden>→</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(v => !v)} aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg hover:bg-stone-100 transition-colors text-[#1A1A17]">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-stone-100 bg-[#FAFAF8] px-4 pb-4 pt-2">
          <div className="flex flex-col gap-0.5 mb-3">
            {NAV_LINKS.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="h-11 px-3 rounded-lg text-sm font-medium text-[#5C5C52]
                           hover:text-[#1A1A17] hover:bg-stone-100 transition-colors flex items-center">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-3 border-t border-stone-100">
            <a href={`${APP_URL}/auth/login`}
              className="h-11 rounded-xl text-sm font-semibold text-[#1A1A17]
                         border border-stone-200 flex items-center justify-center">
              Sign in
            </a>
            <a href={`${APP_URL}/auth/signup`}
              className="h-11 rounded-xl text-sm font-bold text-white
                         flex items-center justify-center gap-2"
              style={{ background: '#D4A017' }}>
              Start free — no card needed
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
