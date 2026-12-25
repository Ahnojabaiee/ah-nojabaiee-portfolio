import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg-rgb) / <alpha-value>)",
        panel: "rgb(var(--panel-rgb) / <alpha-value>)",
        panel2: "rgb(var(--panel2-rgb) / <alpha-value>)",
        line: "rgb(var(--line-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        ink: "rgb(var(--text-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        accent2: "rgb(var(--accent2-rgb) / <alpha-value>)",
        accent3: "rgb(var(--accent3-rgb) / <alpha-value>)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "var(--font-vazirmatn)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-geist-mono)",
          "var(--font-vazirmatn)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace"
        ],
        fa: ["var(--font-vazirmatn)", "var(--font-geist-sans)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
