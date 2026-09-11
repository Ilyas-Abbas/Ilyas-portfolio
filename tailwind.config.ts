import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: {
          blue: "#3b82f6",
          cyan: "#06b6d4",
          indigo: "#6366f1",
          emerald: "#10b981",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.15), rgba(255,255,255,0))",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        dark: {
          primary: "#6366f1",
          secondary: "#06b6d4",
          accent: "#3b82f6",
          neutral: "#0f172a",
          "base-100": "#090d16",
          "base-200": "#0f172a",
          "base-300": "#1e293b",
        },
      },
    ],
  },
};
export default config;

