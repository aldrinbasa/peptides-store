/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--color-bg)",
        surface: "var(--color-surface)",
        foreground: "var(--color-fg)",
        muted: "var(--color-muted)",
        primary: "var(--color-primary)",
        "primary-dark": "var(--color-primary-dark)",
        accent: "var(--color-accent)",
        danger: "var(--color-danger)",
      },
      zIndex: {
        49: "49",
      },
    },
  },
  plugins: [],
};
