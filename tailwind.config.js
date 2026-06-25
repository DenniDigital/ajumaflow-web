/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '475px',
      },
      colors: {
        kente: {
          gold:  '#D4A017',
          green: '#006B3F',
          red:   '#CE1126',
          black: '#1A1A1A',
        },
        brand: {
          50:  '#FFF9E6',
          100: '#FFEDB3',
          200: '#FFD966',
          300: '#FFC933',
          400: '#FFB800',
          500: '#D4A017',
          600: '#A07810',
          700: '#6B5009',
          800: '#362804',
          900: '#1A1400',
        },
        surface: {
          DEFAULT: '#FAFAF8',
          card:    '#FFFFFF',
          muted:   '#F5F4F0',
        },
        ink: {
          DEFAULT: '#1A1A1A',
          muted:   '#5C5C52',
          faint:   '#9C9B93',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        lg: '12px',
        md: '10px',
        sm: '8px',
      },
      keyframes: {
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212,160,23,0.4)' },
          '50%':      { boxShadow: '0 0 0 8px rgba(212,160,23,0)' },
        },
      },
      animation: {
        'slide-up':   'slide-up 0.35s ease-out both',
        'fade-in':    'fade-in 0.25s ease-out both',
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
