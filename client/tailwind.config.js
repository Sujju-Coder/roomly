/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        roomly: {
          forest: '#1D3B2A',
          sage: '#4A6B56',
          cream: '#F6F3EC',
          mint: '#DCE8D6',
          gold: '#E8B858',
        },
      },
    },
  },
  plugins: [],
};