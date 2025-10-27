/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          '50': '#f0f3ff',
          '100': '#e4e9ff',
          '200': '#ccd6ff',
          '300': '#a3b7ff',
          '400': '#7a8eff',
          '500': '#4d5eff',
          '600': '#2331ff',
          '700': '#1a25e6',
          '800': '#0a0d29',
          '900': '#050714',
          '950': '#02030a',
        }
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-20px)',
          }
        }
      }
    },
  },
  plugins: [],
};