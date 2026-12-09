/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: 'rgb(var(--c-navy) / <alpha-value>)',
          raised: 'rgb(var(--c-navy-raised) / <alpha-value>)',
        },
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        stone: 'rgb(var(--c-stone) / <alpha-value>)',
        white: 'rgb(var(--c-white) / <alpha-value>)',
        amber: {
          DEFAULT: 'rgb(var(--c-amber) / <alpha-value>)',
          hover: 'rgb(var(--c-amber-hover) / <alpha-value>)',
        },
        'muted-on-light': 'rgb(var(--c-muted-light) / <alpha-value>)',
        'muted-on-dark': 'rgb(var(--c-muted-dark) / <alpha-value>)',
        'control-border-light': 'rgb(var(--c-border-light) / <alpha-value>)',
        'control-border-dark': 'rgb(var(--c-border-dark) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--surface-bg) / <alpha-value>)',
          card: 'rgb(var(--surface-card) / <alpha-value>)',
          text: 'rgb(var(--surface-text) / <alpha-value>)',
          muted: 'rgb(var(--surface-muted) / <alpha-value>)',
          border: 'rgb(var(--surface-border) / <alpha-value>)',
          divider: 'rgb(var(--surface-divider) / var(--surface-divider-alpha))',
          focus: 'rgb(var(--surface-focus) / <alpha-value>)',
        },
        error: {
          DEFAULT: 'rgb(var(--c-error) / <alpha-value>)',
          bg: 'rgb(var(--c-error-bg) / <alpha-value>)',
          border: 'rgb(var(--c-error-border) / <alpha-value>)',
        },
        success: {
          DEFAULT: 'rgb(var(--c-success) / <alpha-value>)',
          bg: 'rgb(var(--c-success-bg) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
      },
      borderRadius: {
        organic: '2rem',
        pill: '9999px',
      },
      boxShadow: {
        studio: 'var(--shadow-studio)',
        elevated: 'var(--shadow-elevated)',
        glass: 'var(--shadow-glass)',
      },
    },
  },
  plugins: [],
};
