/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',    // Mobile
      'md': '768px',    // Tablet
      'lg': '1024px',   // Desktop pequeno
      'xl': '1280px',   // Desktop grande
      '2xl': '1536px',  // Desktop extra grande
    },
    extend: {},
  },
  plugins: [],
}