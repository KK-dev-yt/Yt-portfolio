export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3b7ced",
        "accent-purple": "#7c3aed",
        "accent-orange": "#f97316",
        "background-dark": "#070b14",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        code: ["JetBrains Mono", "monospace"],
        poppins: ["Poppins", "sans-serif"]
      },
    },
  },
  plugins: [],
}
