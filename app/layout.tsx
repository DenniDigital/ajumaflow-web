import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://ajumaflow.com'),
  title: {
    default: 'AjumaFlow — Business Management Software for Ghana SMEs',
    template: '%s | AjumaFlow',
  },
  description:
    'Free invoicing, payroll, stock management and 21 industry-specific modules built for Ghana. SSNIT, PAYE, GRA-compliant. Start free — no credit card needed.',
  keywords: [
    'Ghana business software', 'accounting software Ghana', 'invoicing Ghana',
    'SSNIT payroll Ghana', 'GRA invoices', 'SME software Ghana', 'AjumaFlow',
    'stock management Ghana', 'business app Ghana',
  ],
  authors: [{ name: 'DenniDigital', url: 'https://ajumaflow.com' }],
  creator: 'DenniDigital',
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: 'https://ajumaflow.com',
    siteName: 'AjumaFlow',
    title: 'AjumaFlow — Business Management Software for Ghana SMEs',
    description:
      'Free invoicing, payroll, stock management and 21 industry-specific modules. SSNIT & GRA-compliant. Built for Ghana.',
    images: [{ url: '/icon.svg', width: 512, height: 512, alt: 'AjumaFlow' }],
  },
  twitter: {
    card: 'summary',
    title: 'AjumaFlow — Business Management for Ghana SMEs',
    description: 'Free invoicing, SSNIT payroll, stock management & 21 industry modules. Built for Ghana.',
    images: ['/icon.svg'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GH">
      <body className="font-body antialiased bg-surface text-ink min-h-screen">
        {children}
      </body>
    </html>
  )
}
