import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: "#39FF14",
          red: "#FF2D55",
          yellow: "#FFD60A",
        },
        dark: {
          100: "#1A1A1A",
          200: "#222222",
          300: "#2A2A2A",
          400: "#111111",
          900: "#0A0A0A",
        },
      },
      boxShadow: {
        neon: "0 0 16px rgba(57,255,20,0.5)",
        "neon-sm": "0 0 8px rgba(57,255,20,0.3)",
        "neon-red": "0 0 16px rgba(255,45,85,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
