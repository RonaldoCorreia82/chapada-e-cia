/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#2D6A4F',
          'green-light': '#52B788',
          'green-dark': '#1B4332',
          earth: '#8B5E3C',
          'earth-light': '#C08B5C',
          cream: '#F5F0E8',
          'cream-dark': '#EDE4D3',
          sky: '#90E0EF',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
