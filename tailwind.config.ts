import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Verdict colors
        go: {
          DEFAULT: '#10b981',
          light: '#d1fae5',
        },
        caution: {
          DEFAULT: '#f59e0b',
          light: '#fef3c7',
        },
        'no-go': {
          DEFAULT: '#ef4444',
          light: '#fee2e2',
        },
        // Brand colors
        brand: {
          primary: '#0f172a',
          secondary: '#64748b',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
