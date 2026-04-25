import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        script: ["var(--font-script)", "cursive"],
        signature: ["var(--font-signature)", "cursive"],
      },
      colors: {
        paper: "var(--color-paper)",
        cream: "var(--color-cream)",
        sand: "var(--color-sand)",
        bone: "var(--color-bone)",
        ink: "var(--color-ink)",
        coal: "var(--color-coal)",
        saddle: {
          DEFAULT: "var(--color-saddle)",
          soft: "var(--color-saddle-soft)",
        },
        stone: "var(--color-stone)",
        mist: "var(--color-mist)",
        // semantic aliases
        canvas: "var(--color-canvas)",
        muted: "var(--color-muted)",
        accent: "var(--color-accent)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
