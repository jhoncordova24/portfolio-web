/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        body: "var(--bg-body)",
        surface: "color-mix(in srgb, var(--bg-surface) calc(<alpha-value> * 100%), transparent)",
        main: "var(--text-main)",
        muted: "var(--text-muted)",
        subtle: "var(--border-subtle)",
        accent: "var(--accent)",
        "accent-contrast": "var(--accent-contrast)",
        badge: "var(--badge-bg)",
      },
    },
  },
  plugins: [],
};
