/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#2563EB',
      },
      spacing: {
        'option-bg': '#F3F4F6',
      },
      borderRadius: {
        'option': '12px',
        'btn': '24px',
      },
    },
  },
  plugins: [],
}