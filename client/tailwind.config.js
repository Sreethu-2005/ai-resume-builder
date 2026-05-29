/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          dark: '#554ce0',
        },
        secondary: {
          DEFAULT: '#8B5CF6',
          dark: '#7c3aed',
        },
        accent: {
          DEFAULT: '#06B6D4',
          dark: '#0891b2',
        },
        darkBg: '#0F172A',
        lightBg: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        headings: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.25)',
        'glass-hover': '0 8px 32px 0 rgba(108, 99, 255, 0.35)',
      },
      backdropBlur: {
        glass: '12px',
      }
    },
  },
  plugins: [],
}
