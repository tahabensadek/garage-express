import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#DC2626', dark: '#B91C1C', light: '#EF4444' },
        dark: { DEFAULT: '#0B0B0D', 800: '#131316', 700: '#1C1C21', 600: '#27272E' },
        accent: { DEFAULT: '#F59E0B' },
        gpp: {
          paper: '#F5F5F1',
          'paper-2': '#EBEBE4',
          ink: '#16191E',
          'ink-soft': '#3E434C',
          line: '#D7D7CE',
          blue: '#2447C5',
          'blue-deep': '#1B3697',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Archivo', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        gpp: ['var(--font-gpp)', 'Outfit', 'system-ui', 'sans-serif'],
        'gpp-mono': ['var(--font-gpp-mono)', 'IBM Plex Mono', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
