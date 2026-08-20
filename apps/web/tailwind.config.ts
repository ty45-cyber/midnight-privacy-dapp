import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          900: "#0A0A0A",
          800: "#171717",
          accent: "#FACC15", // Midnight brand yellow/gold
        }
      }
    },
  },
  plugins: [],
};
export default config;