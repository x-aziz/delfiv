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
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#0EA5E9',
          600: '#0284c7',
          700: '#0369a1',
        },
        purple: {
          500: '#8B5CF6',
          600: '#7C3AED',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 20px rgba(14, 165, 233, 0.5)' },
          'to': { boxShadow: '0 0 30px rgba(139, 92, 246, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}