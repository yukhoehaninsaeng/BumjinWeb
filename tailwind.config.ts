import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "SUIT",
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      colors: {
        /* OCI-inspired vivid corporate red #df0723 as red-600 / brand base */
        brand: {
          DEFAULT: "#df0723",
          hover: "#b8051c",
          tint: "#fee6e7",
        },
        red: {
          50: "#fee6e7",
          100: "#fcd0d3",
          200: "#f9a4ac",
          300: "#f46d7a",
          400: "#ec3b4e",
          500: "#e61930",
          600: "#df0723",
          700: "#b8051c",
          800: "#94081a",
          900: "#7a0c1b",
          950: "#45030b",
        },
        charcoal: {
          DEFAULT: "#111318",
          light: "#1c2029",
          border: "#2a2f3d",
        },
        primary: {
          DEFAULT: "#df0723",
          light: "#fee6e7",
          dark: "#b8051c",
        },
      },
      maxWidth: {
        container: "1920px",
        editorial: "1760px",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
