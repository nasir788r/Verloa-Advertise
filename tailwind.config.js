/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bootFont: ["bootFont"],
      },
      screens: {
        xs: "425px",
      },
      colors: {
        ink: {
          50: "#f4f6fb",
          100: "#e6eaf4",
          400: "#5b6b8c",
          600: "#33415c",
          800: "#131c31",
          900: "#0b1220",
        },
        brand: {
          50: "#fff4ed",
          100: "#ffe4d3",
          400: "#ff8a4c",
          500: "#f9640f",
          600: "#EA580C",
          700: "#c2410c",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(11, 18, 32, 0.18)",
        card: "0 8px 24px -8px rgba(11, 18, 32, 0.12)",
        glow: "0 8px 24px -6px rgba(234, 88, 12, 0.35)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #f9640f 0%, #EA580C 55%, #c2410c 100%)",
        "ink-gradient": "linear-gradient(135deg, #131c31 0%, #0b1220 100%)",
      },
    },
  },
  plugins: [],
}