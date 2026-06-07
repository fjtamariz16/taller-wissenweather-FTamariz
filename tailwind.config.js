/** @type {import('tailwindcss').Config} **/
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        weather: {
          cold:  "#38bdf8",
          warm:  "#fb923c",
          hot:   "#ef4444",
        }
      }
    },
  },
  plugins: [],
}