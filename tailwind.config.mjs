import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Rajdhani', 'sans-serif'],
        serif: ['Zen Old Mincho', 'serif'],
      },
      colors: {
        bg: '#0A0A0A',
        surface: '#1C1C1E',
        ink: '#F2F2F2',
        muted: '#6B6B6F',
        accent: '#D4001A',
        accentDark: '#8B0A14',
      },
    },
  },
  plugins: [typography],
};
