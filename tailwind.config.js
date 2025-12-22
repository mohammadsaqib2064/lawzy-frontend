/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Blue colors for Settings page (Email Notifications & Password Security)
    'bg-blue-50',
    'bg-blue-100',
    'bg-blue-200',
    'bg-blue-500',
    'bg-blue-600',
    'bg-blue-900/20',
    'bg-blue-900/30',
    'bg-blue-900/50',
    'text-blue-400',
    'text-blue-600',
    'border-blue-200',
    'border-blue-800',
    'dark:bg-blue-900/20',
    'dark:bg-blue-900/30',
    'dark:bg-blue-900/50',
    'dark:text-blue-400',
    'dark:border-blue-800',
    'group-hover:bg-blue-200',
    'dark:group-hover:bg-blue-900/50',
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

