/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        luminar: {
          gold: "#FBBF24",
          dark: "#0A0F1C",
          emerald: "#064E3B",
          indigo: "#1E3A8A",
          whiteglass: "rgba(255, 255, 255, 0.1)",
        },
      },
      fontFamily: { sans: ["Poppins", "sans-serif"] },
      boxShadow: { "gold-glow": "0 0 20px rgba(251, 191, 36, 0.4)" },
      backgroundImage: {
        "luminar-gradient": "linear-gradient(to bottom right, #0A0F1C, #064E3B, #1E3A8A)",
      },
      transitionTimingFunction: {
        "smooth-in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
