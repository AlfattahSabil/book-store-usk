/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans:    ["'Outfit'", "system-ui", "sans-serif"],
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        body:    ["'Outfit'", "system-ui", "sans-serif"],
      },
      colors: {
        ink:    "#0f0e0c",
        paper:  "#faf8f4",
        gold:   "#c9a84c",
        muted:  "#8a8070",
      },
    },
  },
  plugins: [],
};
