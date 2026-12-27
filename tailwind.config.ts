import type { Config } from "tailwindcss";

const config: Config = {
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
        /* Bumjin CI Palette: BJ Red + Leaf Orange + Wordmark Charcoal */
        brand: {
          DEFAULT: "#E51923",
          hover: "#C4141D",
          tint: "#FFF1F2",
        },
        spark: {
          DEFAULT: "#FF7A00",
          light: "#FF9A3C",
          tint: "#FFF5EB",
        },
        red: {
          50: "#FFF1F2",
          100: "#FFE0E2",
          200: "#FFC6CA",
          300: "#FF9CA3",
          400: "#FA626D",
          500: "#F2303E",
          600: "#E51923",
          700: "#C4141D",
          800: "#A1141B",
          900: "#85171C",
          950: "#48070A",
        },
        charcoal: {
          DEFAULT: "#1B1D22",
          light: "#2B2E36",
          border: "#363A45",
        },
        primary: {
          DEFAULT: "#E51923",
          light: "#FFF1F2",
          dark: "#C4141D",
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
        "bumjin-gradient": "linear-gradient(135deg, #E51923 0%, #FF7A00 100%)",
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
