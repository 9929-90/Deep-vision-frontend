/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
      },
      colors: {
        bg:      "#0a0a0f",
        surface: "#12121a",
        card:    "#1a1a26",
        border:  "#2a2a3d",
        accent:  "#3b82f6",
        success: "#22c55e",
        warning: "#f59e0b",
        danger:  "#ef4444",
        muted:   "#6b7280",
      },
    },
  },
  plugins: [],
};
