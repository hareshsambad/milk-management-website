import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFBF5",
        milk: "#FFFFFF",
        "sky-50": "#EEF6FD",
        "sky-100": "#DCEBFA",
        primary: "#4A90D9",
        "primary-dark": "#2F6DB5",
        mint: "#7DD3B0",
        "mint-50": "#E9F8F1",
        butter: "#FFD98A",
        peach: "#FFB8A1",
        ink: "#1F2A44",
        body: "#475569",
        muted: "#94A3B8",
      },
    },
  },
  plugins: [],
};

export default config;
