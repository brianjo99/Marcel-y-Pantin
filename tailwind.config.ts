import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0D0D0D",
          charcoal: "#1C1C1C",
          white: "#FFFFFF",
          gray: "#A6A6A6",
          blue: "#1D4ED8",
          "blue-light": "#2563EB",
          "blue-dark": "#1e3a8a",
          silver: "#D9D9D9",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #0D0D0D 0%, #111827 40%, #0a1628 100%)",
        "blue-gradient":
          "linear-gradient(135deg, #1D4ED8 0%, #1e3a8a 100%)",
        "card-gradient":
          "linear-gradient(180deg, rgba(13,13,13,0) 0%, rgba(13,13,13,0.95) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
