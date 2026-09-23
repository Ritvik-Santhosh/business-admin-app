/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", // Scan all pages in the new App Router structure
    "./components/**/*.{js,ts,jsx,tsx}", // Scan UI components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
