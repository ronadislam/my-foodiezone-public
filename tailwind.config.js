/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // এখানে আমরা toggle এর জন্য class based dark mode সেট করলাম
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
