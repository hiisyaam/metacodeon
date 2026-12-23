import type { Config } from "tailwindcss";

export default {
  darkMode: ["selector", "[data-tg-theme='dark']"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "'Bricolage Grotesque'", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "'Figtree'", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        tgBg: "var(--tg-bg)",
        tgBg2: "var(--tg-bg-2)",
        tgOnBg: "var(--tg-on-bg)",
        tgOnBg2: "var(--tg-on-bg-2)",
        tgSurface: "var(--tg-surface)",
        tgSurface2: "var(--tg-surface-2)",
        tgInset: "var(--tg-inset)",
        tgInk: "var(--tg-ink)",
        tgInk2: "var(--tg-ink-2)",
        tgInk3: "var(--tg-ink-3)",
        tgPrimary: "var(--tg-primary)",
        tgPrimary2: "var(--tg-primary-2)",
        tgPrimaryInk: "var(--tg-primary-ink)",
        tgAccent: "var(--tg-accent)",
        tgAccentInk: "var(--tg-accent-ink)",
        tgGood: "var(--tg-good)",
        tgGoodMark: "var(--tg-good-mark)",
        tgBad: "var(--tg-bad)",
        tgBadText: "var(--tg-bad-text)",
        background: "var(--tg-bg)",
        foreground: "var(--tg-ink)",
        card: {
          DEFAULT: "var(--tg-surface)",
          foreground: "var(--tg-ink)",
        },
        popover: {
          DEFAULT: "var(--tg-surface)",
          foreground: "var(--tg-ink)",
        },
        primary: {
          DEFAULT: "var(--tg-primary)",
          foreground: "var(--tg-primary-ink)",
        },
        secondary: {
          DEFAULT: "var(--tg-good)",
          foreground: "var(--tg-ink)",
        },
        muted: {
          DEFAULT: "var(--tg-surface-2)",
          foreground: "var(--tg-ink-3)",
        },
        accent: {
          DEFAULT: "var(--tg-accent)",
          foreground: "var(--tg-accent-ink)",
        },
        destructive: {
          DEFAULT: "var(--tg-bad)",
          foreground: "var(--tg-ink)",
        },
        border: "var(--tg-line-2)",
        input: "var(--tg-surface-2)",
        ring: "var(--tg-focus)",
      },
      borderRadius: {
        xl: "var(--tg-radius-xl)",
        lg: "var(--tg-radius-lg)",
        md: "var(--tg-radius-md)",
        sm: "var(--tg-radius-sm)",
        pill: "var(--tg-radius-pill)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
