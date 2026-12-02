/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff5f7",
          100: "#ffe0e6",
          200: "#ffc2cf",
          300: "#ff8fa3",
          400: "#ff4d6d",
          500: "#ff1744",
          600: "#e60033",
          700: "#c2002a",
          800: "#9d0023",
          900: "#7a001c"
        },
        surface: {
          900: "#0a0a0a",
          800: "#111111",
          700: "#1a1a1a",
          600: "#242424",
          500: "#2e2e2e"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Oswald", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 20px rgba(255, 23, 68, 0.35)",
        card: "0 4px 24px rgba(0, 0, 0, 0.4)"
      }
    }
  },
  plugins: []
};
