/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#1ebdc6', // Exact official logo turquoise
          600: '#149ba3',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#082f49',
        },
        ink: {
          light: '#0f172a',
          muted: '#475569',
          border: '#e2e8f0',
          darkBg: '#090d16',
          darkCard: '#111827',
          darkMuted: '#94a3b8',
        },
      },
      fontFamily: {
        ar: ['"IBM Plex Sans Arabic"', 'system-ui', '-apple-system', 'sans-serif'],
        en: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        prose: '72ch',
      },
    },
  },
  plugins: [],
};

