import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: { max: "330px" },
      s: { max: "480px" },
      m: { max: "600px" },
      l: { max: "1029px" },
      xl: { min: "1030px" },
      xxl: { min: "1440px" },
    },
  },
  plugins: [],
};
export default config;
