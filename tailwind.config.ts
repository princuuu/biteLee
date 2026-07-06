import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#f97316',
          600: '#ea580c',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(249, 115, 22, 0.2), 0 20px 60px rgba(249, 115, 22, 0.16)',
      },
    },
  },
  plugins: [],
} satisfies Config;
