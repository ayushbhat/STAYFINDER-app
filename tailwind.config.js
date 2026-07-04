/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        coral: {
          50: '#fff1ef',
          100: '#ffe3de',
          200: '#ffc9c2',
          500: '#ff5a5f',
          600: '#e7464b',
          700: '#c9353a',
        },
        ocean: {
          50: '#eef9ff',
          100: '#d8f0ff',
          500: '#1688c9',
          600: '#0f6fa9',
          700: '#0d5a89',
        },
      },
      boxShadow: {
        card: '0 20px 45px rgba(15, 23, 42, 0.08)',
        lift: '0 22px 60px rgba(15, 23, 42, 0.16)',
      },
      animation: {
        'fade-up': 'fadeUp 0.55s ease both',
        shimmer: 'shimmer 1.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
};
