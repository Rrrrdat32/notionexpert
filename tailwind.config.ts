import type { Config } from "tailwindcss";

// Brand: the Notion Expert logo is solid ink on paper with a serif wordmark,
// so the palette is monochrome and outlines do the work colour would.
const ink = "#0E0E0E";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF9F6",
        sidebar: "#F3F1EC",
        ink: {
          DEFAULT: ink,
          soft: "#45433E",
          muted: "#7D7A73",
          faint: "#C9C6BE",
        },
        line: "rgba(14, 14, 14, 0.12)",
        hover: "rgba(14, 14, 14, 0.05)",
        accent: {
          DEFAULT: ink,
          soft: "#F0EEE8",
          ink: ink,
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
        serif: ["var(--font-serif)", "Georgia", '"Times New Roman"', "serif"],
        mono: ['"SFMono-Regular"', "Menlo", "Consolas", '"Liberation Mono"', "Courier", "monospace"],
      },
      boxShadow: {
        block: `0 0 0 1.5px ${ink}`,
        lift: `0 0 0 1.5px ${ink}, 4px 4px 0 0 ${ink}`,
        pop: `0 0 0 1.5px ${ink}, 6px 6px 0 0 ${ink}`,
      },
    },
  },
  plugins: [],
};

export default config;
