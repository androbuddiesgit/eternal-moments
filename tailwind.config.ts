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
        ivory: {
          DEFAULT: "#F8F5EF",
          50: "#FDFCFA",
          100: "#F8F5EF",
          200: "#EFE8DC",
        },
        champagne: {
          DEFAULT: "#E8D9C5",
          light: "#F3EADB",
          dark: "#D8C3A5",
        },
        "soft-gold": {
          DEFAULT: "#B99A63",
          light: "#D1B886",
          dark: "#967947",
        },
        "dusty-rose": {
          DEFAULT: "#C99A9A",
          light: "#E5C6C6",
          soft: "#F7ECEC",
          dark: "#A37272",
        },
        "dark-brown": {
          DEFAULT: "#44382F",
          light: "#66574C",
          muted: "#87776B",
          deep: "#2B221C",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "var(--font-playfair)", "Georgia", "serif"],
        display: ["var(--font-playfair)", "var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "editorial-gradient":
          "linear-gradient(180deg, #F8F5EF 0%, #F3EADB 50%, #F8F5EF 100%)",
        "rose-gradient":
          "linear-gradient(180deg, #FDF9F8 0%, #F7ECEC 55%, #FDF9F8 100%)",
      },
      boxShadow: {
        editorial: "0 20px 50px -24px rgba(68, 56, 47, 0.16)",
        card: "0 10px 30px -15px rgba(68, 56, 47, 0.10)",
        gold: "0 12px 32px -12px rgba(185, 154, 99, 0.35)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "float-slow": "float-slow 5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
