/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
      colors: {
        brand: { 50: "#f0fdf4", 100: "#dcfce7", 200: "#bbf7d0", 300: "#86efac", 400: "#4ade80", 500: "#22c55e", 600: "#16a34a", 700: "#15803d", 800: "#166534", 900: "#14532d", lime: "#b6f500" },
        ink: { DEFAULT: "#0f172a", soft: "#475569", mute: "#94a3b8" },
      },
      boxShadow: { card: "0 2px 14px rgba(15, 23, 42, 0.06)", pop: "0 12px 40px rgba(22, 101, 52, 0.15)" },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
