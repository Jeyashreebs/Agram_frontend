/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#163a3a",
        teal: {
          50: "#eff8f6",
          100: "#d9eee9",
          600: "#23796f",
          700: "#1d665e",
        },
        coral: "#e98268",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
