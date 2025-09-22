/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fdf6e3',
          100: '#faecc2',
          200: '#f5d896',
          300: '#efc069',
          400: '#e8a63c',
          500: '#e18b1a',
          600: '#d17b10',
          700: '#b8650f',
          800: '#9f5413',
          900: '#844614',
        },
        cream: {
          50: '#fefdf8',
          100: '#fdfaee',
          200: '#faf4d6',
          300: '#f6ecb8',
          400: '#f1e194',
          500: '#ebd46a',
          600: '#e4c54b',
          700: '#d4b63e',
          800: '#b19736',
          900: '#8f7b31',
        }
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}



