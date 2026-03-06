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
        primary2: "var(--color-primary-2)",
        accent: "var(--color-accent)",
        green: "var(--color-green)",
      },
      zIndex: {
        49: "49",
      },
    },
  },
  plugins: [],
};
