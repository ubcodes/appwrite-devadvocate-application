/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        appwrite: {
          DEFAULT: '#FD366E',
          dark: '#E91E63',
          light: '#FF6B9D',
        },
      },
      fontFamily: {
        sans: ['Belleza', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

