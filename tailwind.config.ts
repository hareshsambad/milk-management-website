import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep dairy-tech palette
        dark: {
          DEFAULT: "#0B1512",
          surface: "#111F19",
          card: "#182820",
          elevated: "#20342A",
          border: "#2A3B31",
          muted: "#B0BDB5",
          text: "#F4F7F4",
        },
        light: {
          DEFAULT: "#F3F6F1",
          surface: "#FFFFFF",
          card: "#FFFFFF",
          border: "#E2E8DF",
          muted: "#5A6E62",
          text: "#17251D",
        },
        brand: {
          DEFAULT: "#2E8B57",
          hover: "#257247",
          accent: "#66D19E",
          glow: "rgba(102, 209, 158, 0.15)",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          dark: "#1EBE5D",
          light: "#DCF8C6",
          bg: "#075E54",
        },
      },
    },
  },
  plugins: [],
};

export default config;
