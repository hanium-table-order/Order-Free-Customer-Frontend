import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/domains/**/*.{ts,tsx}',
    './src/styles/**/*.{css}',
  ],
  theme: {
    extend: {},
  },
} satisfies Config;
