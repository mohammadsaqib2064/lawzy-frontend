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
          start: '#4F46E5', // Deep Indigo
          end: '#9333EA', // Electric Purple
        },
        accent: {
          start: '#06B6D4', // Neon Cyan
          end: '#22D3EE', // Turquoise
        },
        status: {
          success: '#16A34A',
          warning: '#FBBF24',
          error: '#F87171',
        },
        text: {
          dark: '#111827',
          light: '#F9FAFB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

