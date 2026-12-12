/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EF',
          200: '#F1E9DA',
        },
        espresso: {
          400: '#A0785C',
          500: '#7A5540',
          600: '#5E4030',
          700: '#473024',
          800: '#33241B',
          900: '#221812',
        },
        mocha: {
          300: '#C9A98F',
          400: '#B08A6D',
        },
        caramel: {
          400: '#D9A05B',
          500: '#C98A3D',
        },
        sage: {
          500: '#7C8B6F',
          600: '#61705A',
        },
        brick: {
          500: '#B4533A',
          600: '#9A4530',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
