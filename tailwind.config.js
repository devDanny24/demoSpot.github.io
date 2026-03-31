/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#f4bd12',
          salmon: '#ef8371',
          black: '#000000',
          white: '#ffffff',
        },
      },
      fontFamily: {
        heading: ['Antonio', 'Impact', 'sans-serif'],
        body: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
