/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f3f6ff',
          100: '#e4ecff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          700: '#374151',
          800: '#1f2933',
          900: '#111827',
        },
      },
    },
  },
  plugins: [],
}
