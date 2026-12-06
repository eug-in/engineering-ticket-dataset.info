import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: { ink: "#09111f", cobalt: "#5b8cff" },
      boxShadow: { glass: "0 20px 60px rgba(15, 23, 42, 0.12)" },
    },
  },
  plugins: [],
};
export default config;
