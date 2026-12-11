import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4F4F1',
          deep: '#EAEAE4',
          card: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#10141A',
          soft: '#2A3138',
          muted: '#5C6570',
        },
        steel: {
          DEFAULT: '#2E4F6E',
          deep: '#20394F',
          light: '#4C7396',
        },
        signal: {
          DEFAULT: '#C0342B',
          deep: '#9E2620',
        },
        pe: '#B9C400',
        line: 'rgba(16, 20, 26, 0.12)',
        'line-strong': 'rgba(16, 20, 26, 0.22)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        rail: '0.18em',
      },
      maxWidth: {
        shell: '78rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
