/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#ebe1cb', light: '#f7f1e3' },
        ink: '#1b1815',
        accent: '#b3122f',
      },
      fontFamily: {
        display: ['Gloock', 'Georgia', 'serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
