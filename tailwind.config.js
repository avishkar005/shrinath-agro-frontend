/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        jaggery: {
          50:  '#fdf8f0',
          100: '#faefd9',
          200: '#f4dba9',
          300: '#ecc06d',
          400: '#e3a03d',
          500: '#d4851e',
          600: '#b86714',
          700: '#964d13',
          800: '#7a3e16',
          900: '#653415',
          950: '#3a1a08',
        },
        earth: {
          50:  '#f9f5f0',
          100: '#f0e7d8',
          200: '#dfcdb0',
          300: '#c9ab80',
          400: '#b48a55',
          500: '#a3753e',
          600: '#8a5e33',
          700: '#6f4a2b',
          800: '#5c3d27',
          900: '#4d3424',
          950: '#291a11',
        },
        cream: {
          50:  '#fefdf9',
          100: '#fdf9ec',
          200: '#faf0d0',
          300: '#f5e2a8',
          400: '#eecf75',
          500: '#e5ba48',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
