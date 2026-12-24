/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF3E4",
        "cream-deep": "#F4E8D3",
        ink: "#4A3F35",
        "ink-soft": "#6B5D4F",
        sky: "#AFD3E2",
        "sky-deep": "#8CBBCE",
        peach: "#F2B880",
        sage: "#8FA998",
        coral: "#E8714A",
        "coral-deep": "#D15F3A",
        dusk: "#2B2A3D",
        "dusk-deep": "#1C1B2A",
      },
      fontFamily: {
        display: ["Gambarino", "Georgia", "serif"],
        body: ["Synonym", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
