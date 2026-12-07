/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["Cinzel", "Trajan Pro", "serif"],
        sans: [
          "EB Garamond",
          "Garamond",
          "Georgia",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      colors: {
        aero: {
          // Versailles gilt scale (kept under the old "aero" name so every
          // existing accent class turns gold without touching components)
          50: "#fbf6e9",
          100: "#f5e9c8",
          200: "#ecd594",
          300: "#e0bd5c",
          400: "#d4a537",
          500: "#c08f24",
          600: "#a5761b",
          700: "#845b17",
          800: "#6b4918",
          900: "#573c17",
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        glass:
          "0 14px 40px -14px rgba(74, 48, 12, 0.45), inset 0 1px 0 0 rgba(255,244,214,0.6)",
        "glass-dark":
          "0 18px 50px -12px rgba(0, 0, 0, 0.75), inset 0 1px 0 0 rgba(236,213,148,0.18)",
        glow: "0 0 0 1px rgba(212,165,55,0.55), 0 12px 36px -8px rgba(212,165,55,0.5)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "sheen-move": {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 7s ease-in-out infinite",
        sheen: "sheen-move 1.1s ease",
      },
    },
  },
  plugins: [],
}
