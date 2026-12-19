import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // stage = deep indigo night used across hero / footer / admin chrome
        stage: "oklch(0.14 0.045 276 / <alpha-value>)",
        stageSoft: "oklch(0.19 0.05 280 / <alpha-value>)",
        violet: "oklch(0.48 0.25 286 / <alpha-value>)",
        violetDeep: "oklch(0.35 0.20 285 / <alpha-value>)",
        violetSoft: "oklch(0.93 0.03 288 / <alpha-value>)",
        glow: "oklch(0.75 0.15 250 / <alpha-value>)",
        highlight: "oklch(0.88 0.17 89 / <alpha-value>)",
        highlightSoft: "oklch(0.94 0.09 92 / <alpha-value>)",
        lavender: "oklch(0.97 0.012 285 / <alpha-value>)",
        ink: "oklch(0.22 0.04 280 / <alpha-value>)",
        muted: "oklch(0.51 0.03 280 / <alpha-value>)",
        // legacy aliases kept so the admin panel keeps working
        forest: "oklch(0.35 0.20 285 / <alpha-value>)",
        forestLight: "oklch(0.45 0.22 286 / <alpha-value>)",
        gold: "oklch(0.88 0.17 89 / <alpha-value>)",
        goldSoft: "oklch(0.94 0.09 92 / <alpha-value>)",
        cream: "oklch(0.985 0.005 285 / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        display: ["var(--font-heading)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 60px -32px oklch(0.22 0.04 280 / 0.45)",
        lift: "0 30px 80px -40px oklch(0.14 0.045 276 / 0.65)",
      },
      borderRadius: { "4xl": "2rem" },
    },
  },
  plugins: [],
};
export default config;
