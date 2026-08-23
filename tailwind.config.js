/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}", "./app/**/*.{js,ts,jsx,tsx}"],
  darkMode: "selector",
  theme: {
    extend: {
      fontFamily: {
        serrat: "Montserrat",
        spartan: "League Spartan",
        lato: "Lato",
        jolly: "Jolly Lodger",
      },
      colors: {
        cyber: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344",
        },
        slate: {
          850: "#1a2332",
          925: "#0f1724",
          950: "#0a1120",
        },
      },
    },
  },
  plugins: [],
};
