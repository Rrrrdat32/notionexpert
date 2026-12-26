import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FBFBFA",
        sidebar: "#F7F7F5",
        ink: {
          DEFAULT: "#37352F",
          soft: "#5F5E5B",
          muted: "#91918E",
          faint: "#C7C6C3",
        },
        line: "rgba(55, 53, 47, 0.09)",
        hover: "rgba(55, 53, 47, 0.06)",
        accent: {
          DEFAULT: "#2F6BD8",
          soft: "#EAF1FC",
          ink: "#1F4FA8",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI Variable Display"',
          '"Segoe UI"',
          "Helvetica",
          '"Apple Color Emoji"',
          "Arial",
          "sans-serif",
          '"Segoe UI Emoji"',
        ],
        mono: ['"SFMono-Regular"', "Menlo", "Consolas", '"Liberation Mono"', "Courier", "monospace"],
      },
      boxShadow: {
        block: "0 0 0 1px rgba(15, 15, 15, 0.06), 0 2px 4px rgba(15, 15, 15, 0.04)",
        lift: "0 0 0 1px rgba(15, 15, 15, 0.06), 0 4px 12px rgba(15, 15, 15, 0.08)",
        pop: "0 0 0 1px rgba(15, 15, 15, 0.05), 0 3px 6px rgba(15, 15, 15, 0.1), 0 9px 24px rgba(15, 15, 15, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
