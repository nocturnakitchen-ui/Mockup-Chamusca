/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#0D3B1E',
        'primary-light': '#1B5E35',
        accent: '#22C55E',
        'accent-light': '#DCFCE7',
      },
    },
  },
  plugins: [],
};
