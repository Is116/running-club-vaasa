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
        primary: {
          DEFAULT: '#FF6B35',
          dark: '#E5501A',
          light: '#FF8555',
        },
        secondary: {
          DEFAULT: '#FFB800',
          dark: '#E5A500',
        },
        dark: {
          DEFAULT: '#0A0E27',
          lighter: '#1A1F3A',
          card: '#141729',
        },
        accent: {
          blue: '#4FC3F7',
          purple: '#9C27B0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #FF6B35 0%, #FFB800 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0A0E27 0%, #1A1F3A 100%)',
      },
    },
  },
  plugins: [],
}
