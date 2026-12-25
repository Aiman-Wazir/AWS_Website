/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './lib/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#151515',
        'accent-green': '#73eb54',
        'off-white': '#f4f4ef',
        'card-gray': '#f4f5f3',
        'border-soft': '#c9c9c6',
        'border-card': '#bbbcb7',
      },
      fontFamily: {
        mono: ['var(--font-builder-mono)', 'ui-monospace', 'monospace'],
        ember: ['var(--font-campus-ember)', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        content: '1160px',
      },
    },
  },
  plugins: [],
};