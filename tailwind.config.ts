import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'forge-bg': '#0B0D12',
        'forge-surface': '#141821',
        'forge-border': '#1E2235',
        'forge-text': '#FFFFFF',
        'forge-muted': '#A1A1AA',
        primary: '#454dcc',
      },
      letterSpacing: {
        widest: '6px',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
