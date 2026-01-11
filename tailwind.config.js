module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4AF37", // cor principal dourada
          light: "#F4D35E",
          muted: "#EFE2B6",
        },
        siteText: "#1F2937" // texto escuro para contraste
      },
    },
  },
  plugins: [],
};