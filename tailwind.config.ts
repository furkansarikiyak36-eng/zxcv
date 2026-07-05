import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'var(--brand)',
          fg: 'var(--brand-fg)',
        },
      },
    },
  },
  plugins: [],
};

export default config;
