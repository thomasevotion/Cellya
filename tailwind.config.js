/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        immersia: {
          primary: '#0B1C73',
          secondary: '#05A2D9',
          accent: '#E6557B',
          neutral: '#666666',
          white: '#FFFFFF',
          black: '#000000',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'Arial', 'sans-serif'],
        montserrat: ['Montserrat', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(230, 85, 123, 0.35)',
      },
    },
  },
}
