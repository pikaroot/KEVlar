import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Executive obsidian-slate neutrals + variable-driven accent (indigo-*).
      colors: {
        zinc: {
          50: "#f4f5f7",
          100: "#edf0f2",
          200: "#dce1e6",
          300: "#c4cbd2",
          400: "#9ba3ab",
          500: "#646d76",
          600: "#48515b",
          700: "#2a3138",
          800: "#1c2126",
          900: "#101315",
          950: "#090b0c",
        },
        indigo: Object.fromEntries(
          [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((k) => [
            k,
            `rgb(var(--acc-${k}) / <alpha-value>)`,
          ]),
        ),
      },
      borderRadius: {
        DEFAULT: "6px",
        md: "8px",
        lg: "10px",
        xl: "12px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        "kev-pulse": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(225, 29, 72, 0.5)" },
          "50%": { opacity: "0.85", boxShadow: "0 0 0 6px rgba(225, 29, 72, 0)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translateY(12px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "kev-pulse": "kev-pulse 1.8s ease-in-out infinite",
        "fade-in": "fade-in 0.35s ease-out",
        "toast-in": "toast-in 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
