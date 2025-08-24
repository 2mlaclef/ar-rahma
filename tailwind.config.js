/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        islamic: {
          50: '#f0f9f4',
          100: '#dcf2e3',
          200: '#bce4cb',
          300: '#8bcfa6',
          400: '#54b37a',
          500: '#2E8B57', // Primary Islamic Green
          600: '#237045',
          700: '#1e5a39',
          800: '#1a472f',
          900: '#163a28',
        },
        gold: {
          50: '#fefbf0',
          100: '#fcf4d9',
          200: '#f8e8b2',
          300: '#f2d481',
          400: '#ecbc54',
          500: '#D4AF37', // Islamic Gold
          600: '#b8941e',
          700: '#947319',
          800: '#7a5c1a',
          900: '#674c1b',
        },
      },
      fontFamily: {
        'arabic': ['Amiri', 'serif'],
        'sans': ['Noto Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};