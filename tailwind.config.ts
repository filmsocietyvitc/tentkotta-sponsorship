import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#641E24",
          deep: "#461318",
          light: "#7F2A31",
        },
        cream: {
          DEFAULT: "#F1E4C8",
          dark: "#E5D3AD",
          light: "#F8F0DF",
        },
        mustard: {
          DEFAULT: "#D5A441",
          dark: "#B58525",
          light: "#E5BE67",
        },
        forest: {
          DEFAULT: "#344B3C",
          deep: "#24352A",
          light: "#486552",
        },
        charcoal: {
          DEFAULT: "#211E1A",
          deep: "#151310",
          soft: "#2E2924",
        },
        retroOrange: {
          DEFAULT: "#C66A36",
          dark: "#A45224",
          light: "#DC8652",
        },
      },
      fontFamily: {
        poster: ["var(--font-rozha)", "Georgia", "serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
        condensed: ["var(--font-oswald)", "Arial Narrow", "sans-serif"],
        sans: ["var(--font-ibm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        marquee: "0.18em",
        credits: "0.24em",
      },
      boxShadow: {
        poster: "0 18px 45px -12px rgba(21, 19, 16, 0.55)",
        ticket: "0 12px 28px -10px rgba(21, 19, 16, 0.45)",
        paper: "0 4px 20px rgba(33, 30, 26, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
