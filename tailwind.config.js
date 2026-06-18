/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/features/**/*.{js,jsx,ts,tsx}",
    "./src/context/**/*.{js,jsx,ts,tsx}",
    "./src/hooks/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          amber: '#f2a941',
          amberLight: '#f2a941',
          charcoal: '#121212',
          card: '#1E1E1E',
          gray: '#282828',
          border: '#2E2E2E',
          red: '#E05A47',
        }
      }
    },
  },
  plugins: [],
}
