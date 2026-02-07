/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2C3E50', // Bleu Acier
          dark: '#1a252f',
        },
        secondary: '#BDC3C7', // Gris Aluminium
        accent: {
          DEFAULT: '#E67E22', // Orange Industriel
          light: '#f39c12',
        },
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        title: ['Montserrat', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'indust': '2px',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
