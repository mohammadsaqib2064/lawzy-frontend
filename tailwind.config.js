/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Blue colors for Settings page (Email Notifications & Password Security) - Very light backgrounds
    'bg-blue-25',
    'bg-blue-50',
    'bg-blue-100',
    'bg-blue-200',
    'bg-blue-500',
    'bg-blue-600',
    'bg-blue-900/5',
    'bg-blue-900/10',
    'bg-blue-900/20',
    'bg-blue-900/30',
    'bg-blue-900/50',
    'text-blue-400',
    'text-blue-600',
    'border-blue-200',
    'border-blue-800',
    'dark:bg-blue-900/5',
    'dark:bg-blue-900/10',
    'dark:bg-blue-900/20',
    'dark:bg-blue-900/30',
    'dark:bg-blue-900/50',
    'dark:text-blue-400',
    'dark:border-blue-800',
    'group-hover:bg-blue-100',
    'group-hover:bg-blue-200',
    'dark:group-hover:bg-blue-900/20',
    'dark:group-hover:bg-blue-900/30',
    'dark:group-hover:bg-blue-900/50',
    // Primary colors for checkbox and focus states
    'text-primary-end',
    'focus:ring-primary-end',
    'focus:ring-2',
    'focus:ring-offset-2',
    // Status colors
    'bg-status-error',
    'bg-status-success',
    'text-status-error',
    'text-status-success',
    'border-status-error',
    'hover:bg-status-error',
    'hover:text-white',
    'hover:bg-status-error/90',
    'bg-status-error/10',
    // Gray colors
    'bg-gray-50',
    'bg-gray-200',
    'text-gray-400',
    'text-gray-500',
    'text-gray-600',
    'border-gray-200',
    'border-gray-300',
    'hover:bg-gray-50',
    'dark:hover:bg-gray-800/50',
    // Yellow colors
    'bg-yellow-500',
    'text-yellow-600',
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
        blue: {
          25: '#FAFBFF', // Almost white with very subtle blue tint for Settings page backgrounds
          50: '#F8FAFF', // Very light blue for icon containers
          100: '#DBEAFE',
          200: '#BFDBFE',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          800: '#1E40AF',
          900: '#1E3A8A',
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

