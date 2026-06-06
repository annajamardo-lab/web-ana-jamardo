/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#06040e',
        'deep-teal': '#10242f',
        graphite: '#452623',
        fog: '#f5f5f5',
        paper: '#ffffff',
        mist: '#e1edf2',
        terracotta: '#e39a4d',
        lavender: '#cbb0eb',
        plum: '#1f1738',
        sky: '#a5c8d8',
        cream: '#f6ddc4',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '1200px',
      },
      borderRadius: {
        card: '24px',
        feature: '56px',
        badge: '16px',
      },
      spacing: {
        18: '72px',
        30: '120px',
      },
    },
  },
  plugins: [],
};
