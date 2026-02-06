/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'charcoal': '#1A1A1C',
        'burgundy': '#7A1E2E',
        'gold': '#C7A86E',
        'olive': '#5A5F3B',
        'off-white': '#F7F5F2',
        'stone-grey': '#DAD5CE',
        'graphite': '#3D3D40',
      },
      fontFamily: {
        'heading': ['Merriweather', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'burgundy-gold': 'linear-gradient(135deg, #7A1E2E 0%, #C7A86E 100%)',
        'charcoal-graphite': 'linear-gradient(135deg, #1A1A1C 0%, #3D3D40 100%)',
      },
    },
  },
  plugins: [],
}

