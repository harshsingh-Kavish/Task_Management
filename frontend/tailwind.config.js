/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
        },
        dark: '#1a1a1a',
        darkGray: '#2d2d2d',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      },
      boxShadow: {
        'primary': '0 4px 14px 0 rgba(22, 163, 74, 0.25)',
        'primary-lg': '0 10px 40px 0 rgba(22, 163, 74, 0.2)',
      },
    },
  },
  plugins: [],
}
