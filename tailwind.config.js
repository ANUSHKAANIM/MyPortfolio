/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oceanBlue: "#1e3a8a",
        seaFoam: "#3b82f6",
      },
      animation: {
        gradient: "gradientBG 15s ease infinite",
      },
      keyframes: {
        gradientBG: {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};