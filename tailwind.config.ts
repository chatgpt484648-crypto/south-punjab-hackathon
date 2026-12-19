import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06231a",
        forest: "#0a3a2a",
        forestLight: "#12513c",
        gold: "#d9b45b",
        goldSoft: "#f0d99b",
        cream: "#fbf8f1",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px -30px rgba(6,35,26,0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
