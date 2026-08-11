/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F2",
        ink: "#0A0A0A",
        graphite: "#3D3D3B",
        smoke: "#8C8C86",
        line: "#DEDCD4",
        signal: "#FF3B1F",
        live: "#2BD576",
      },
      fontFamily: {
        display: ["Unbounded", "sans-serif"],
        hero: ["Fraunces", "serif"],
        body: ["Manrope", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
}
