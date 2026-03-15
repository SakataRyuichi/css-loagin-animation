import type { Config } from 'tailwindcss';

const PULSE_SCALE_MIN = 1;
const PULSE_SCALE_MAX = 1.15;

export default {
  safelist: ['gap-[8px]', 'gap-[10px]', 'gap-[12px]', 'gap-[15px]', 'gap-[18px]', 'gap-[20px]'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      keyframes: {
        'pulse-dot': {
          '0%, 100%': {
            transform: `scale(${PULSE_SCALE_MIN})`,
            backgroundColor: 'var(--loader-color)',
          },
          '50%': {
            transform: `scale(${PULSE_SCALE_MAX})`,
            backgroundColor: 'var(--loader-accent)',
          },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot var(--loader-duration, 1.5s) var(--loader-timing-function, ease-in-out) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
