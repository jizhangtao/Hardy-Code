/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070707',
          900: '#10100F',
          850: '#161615',
          800: '#1E1F1C',
        },
        mist: {
          100: '#F5F7FA',
          200: '#DDE4EE',
          300: '#AEB8C7',
          400: '#7F8A9C',
        },
        accent: {
          cyan: '#9BE7FF',
          violet: '#A994FF',
          silver: '#D9E1EF',
        },
        lime: '#CCFF00',
        orange: '#FF7A1A',
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif',
        ],
        display: ['Georgia', 'Times New Roman', 'Songti SC', 'serif'],
      },
      boxShadow: {
        ambient: '0 28px 90px rgba(0, 0, 0, 0.38)',
        line: '0 0 0 1px rgba(255, 255, 255, 0.08)',
      },
      backgroundImage: {
        'surface-grid':
          'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
