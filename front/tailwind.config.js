/** @type {import('tailwindcss').Config} */
module.exports = {
  // O Tailwind lê estes arquivos e gera CSS só das classes que encontrar.
  content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Cores do projeto. Ex.: "brand" vira bg-brand, text-brand, border-brand.
      colors: {
        page: '#121214',
        surface: '#202020',
        line: '#393939',
        brand: { DEFAULT: '#ff4545', dark: '#cc0000' },
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
