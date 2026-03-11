import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A1626',
        card: '#122338',
        accent: '#F2B544',
        accentSecondary: '#27C2A6',
        textPrimary: '#F5F7FA',
        textMuted: '#A4B0C0'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      boxShadow: {
        glow: '0 8px 30px rgba(39, 194, 166, 0.2)'
      }
    }
  },
  plugins: []
};

export default config;
