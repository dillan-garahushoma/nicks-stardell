/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        limestone: '#F6F5F1',
        stone: '#EAE7DF',
        navy: {
          DEFAULT: '#0B1B2B',
          deep: '#07121E',
          slate: '#13273D',
        },
        ink: {
          DEFAULT: '#0F1C2A',
          muted: '#4A5563',
          light: '#F6F5F1',
        },
        action: {
          DEFAULT: '#0F4C81',
          hover: '#0A365C',
        },
        signal: {
          DEFAULT: '#C84E17',
          hover: '#A83E0E',
          bright: '#F27830',
          'bright-hover': '#FF8942',
        },
        cobalt: '#002EE6',
        hairline: '#D6D2C7',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        organic: '2rem',
        pill: '9999px',
      },
      boxShadow: {
        studio: '0 28px 70px -24px rgba(11, 27, 43, 0.28)',
        elevated: '0 18px 44px -18px rgba(11, 27, 43, 0.16)',
        glass: 'inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 14px 36px -14px rgba(4, 12, 22, 0.45)',
      },
    },
  },
  plugins: [],
};
