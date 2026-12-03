/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0F766E',
        leaf: '#16A34A',
        sky: '#0284C7',
        canvas: '#F8FAFC',
      },
    },
  },
  plugins: [],
}
