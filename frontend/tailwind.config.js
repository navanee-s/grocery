/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        amazon: {
          DEFAULT: "#FF9900",
          dark: "#E88A00",
          bg: "#232F3E",
          light: "#FFF8E7",
        },
        flipkart: {
          DEFAULT: "#2874F0",
          dark: "#1A5FCC",
          bg: "#1B2631",
          light: "#EBF2FF",
        },
      },
    },
  },
  plugins: [],
};
