import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          primary: "#406fd1",
          secondary: "#81a4ef",
          accent: "#3c78f8",
          neutral: "#142038",
          "base-100": "#f1f4fa",
        },
        dark: {
          primary: "#2e5bbd",
          secondary: "#10337e",
          accent: "#0743c5",
          neutral: "#132239",
          "base-100": "#05090f",
        },
      },
    ],
  },
};
export default config;
