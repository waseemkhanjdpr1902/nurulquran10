import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        arabic: ["var(--font-arabic)", "serif"],
        display: ["var(--font-display)", "serif"],
      },
      colors: {
        ink: "#0A0A0F",
        parchment: "#FAF8F2",
        gold: {
          50: "#FFF9E6",
          100: "#FFF0B3",
          200: "#FFE066",
          300: "#FFD11A",
          400: "#EDB800",
          500: "#C49800",
          DEFAULT: "#C49800",
          600: "#9B7800",
          700: "#745A00",
          800: "#4E3C00",
          900: "#271E00",
        },
        emerald: {
          50: "#E8FDF4",
          100: "#C2F5E0",
          200: "#83EBC0",
          300: "#45DFA0",
          400: "#1FCC83",
          500: "#12B26E",
          DEFAULT: "#12B26E",
          600: "#0E9059",
          700: "#0A6E44",
          800: "#074D2F",
          900: "#032B1A",
        },
        lapis: {
          50: "#EEF2FF",
          100: "#D5DFFF",
          200: "#AAC0FF",
          300: "#80A0FF",
          400: "#5580FF",
          500: "#2B60FF",
          DEFAULT: "#2B60FF",
          600: "#1040CC",
          700: "#0C2F99",
          800: "#081E66",
          900: "#040D33",
        },
      },
      backgroundImage: {
        "geometric": "url('/patterns/geometric.svg')",
        "grain": "url('/noise.png')",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "shimmer": "shimmer 2s linear infinite",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.3s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(196, 152, 0, 0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(196, 152, 0, 0.7)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      boxShadow: {
        "gold": "0 4px 30px rgba(196, 152, 0, 0.25)",
        "gold-lg": "0 8px 60px rgba(196, 152, 0, 0.35)",
        "dark": "0 4px 30px rgba(0, 0, 0, 0.4)",
        "glow": "0 0 40px rgba(196, 152, 0, 0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
