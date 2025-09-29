/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sephora-black': '#000000',
        'sephora-white': '#FFFFFF',
        'sephora-red': '#D61C28',
        'light-gray': '#F8F8F8',
        'medium-gray': '#E8E8E8',
        'text-gray': '#666666',
        'dark-gray': '#333333',
        'success': '#00A651',
        'warning': '#FF6900',
        'error': '#D61C28',
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '18px',
        'xl': '24px',
        '2xl': '32px',
      },
      fontWeight: {
        light: '300',
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
      },
      borderRadius: {
        DEFAULT: '6px',
        'lg': '8px',
      },
    },
  },
  plugins: [],
}