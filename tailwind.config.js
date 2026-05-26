/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: '#0D0D0D',
        'ink-2': '#1A1A2E',
        cream: '#F5F0E8',
        'cream-2': '#EDE8DC',
        gold: '#C9A84C',
        'gold-light': '#E8C96B',
        steel: '#4A5568',
      },
    },
  },
  plugins: [],
}
