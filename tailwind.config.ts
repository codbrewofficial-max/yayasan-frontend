import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep teal — institutional anchor for trust & credibility.
        brand: {
          50: "#f0f7f6",
          100: "#d6eae7",
          200: "#aedae4",
          300: "#8cc9c2",
          400: "#54a89f",
          500: "#2f8a80",
          600: "#206f67",
          700: "#1b5953",
          800: "#194842",
          900: "#173d38",
          DEFAULT: "#1b5953",
        },
        // Warm sand — human, empathetic accent (not brown-dominant).
        accent: {
          50: "#fbf7f0",
          100: "#f5ebd8",
          200: "#ecd6ad",
          300: "#e0bd7d",
          400: "#d4a254",
          500: "#c6883a",
          DEFAULT: "#c6883a",
        },
        ink: {
          DEFAULT: "#1c2422",
          muted: "#5b6864",
          soft: "#8a9691",
        },
        surface: {
          DEFAULT: "#ffffff",
          muted: "#f4f7f5",
          line: "#e3e9e6",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
