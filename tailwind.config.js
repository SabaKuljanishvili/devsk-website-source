/** @type {import('tailwindcss').Config} */
export default {
  // "class" only: never auto-flip colors when the OS is in dark mode.
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F6F5F2",
        sand: "#EAE5DC",
        ink: "#111111",
        graphite: "#5A5D62",
        smoke: "#8C8C86",
        line: "#EAE5DC",
        signal: "#D93829",
        live: "#2BD576",
      },
      fontFamily: {
        display: ["var(--display)", "Bodoni Moda", "Georgia", "serif"],
        hero: ["var(--display)", "Bodoni Moda", "Georgia", "serif"],
        body: ["var(--body)", "Manrope", "system-ui", "sans-serif"],
        mono: ["var(--mono)", "Space Mono", "ui-monospace", "monospace"],
        brand: ["var(--font-brand)", "Syne", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
}
