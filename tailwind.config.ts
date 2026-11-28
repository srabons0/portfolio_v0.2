import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { fontFamily: { display: ["var(--font-display)", "system-ui", "sans-serif"], mono: ["var(--font-mono)", "ui-monospace", "monospace"] } } },
  plugins: [],
} satisfies Config;
