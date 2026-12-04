import type { Config } from "tailwindcss";

/**
 * SkillLoop Design Tokens
 * ---------------------------------------------------------------
 * Brand: modern purple SaaS (Coursera x Notion x AI tooling).
 * All colours, radii, shadows and animations used in the UI are
 * declared here so the whole product stays visually consistent.
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        /* Primary brand purple scale */
        brand: {
          50: "#F7F5FF",
          100: "#EDE9FE",
          200: "#DCD5FC",
          300: "#C6B8F8",
          400: "#A78EF1",
          500: "#8C68EC",
          600: "#7655E8", // PRIMARY
          700: "#6040D5", // SECONDARY
          800: "#4E31B4",
          900: "#412B8F",
          950: "#291B5C",
        },
        /* Neutrals tuned towards indigo so greys look cohesive with purple */
        ink: {
          50: "#F8F8FC",
          100: "#F1F1F7",
          200: "#E4E4EE",
          300: "#C9C9D9",
          400: "#9A9AB4",
          500: "#71718F",
          600: "#525270",
          700: "#3C3C55",
          800: "#292940",
          900: "#1A1A2E",
          950: "#0E0E1B",
        },
        lavender: {
          50: "#FBFAFF",
          100: "#F6F3FF",
          200: "#EFEAFF",
        },
        success: {
          50: "#ECFDF5",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
        },
        warning: {
          50: "#FFFBEB",
          500: "#F59E0B",
          600: "#D97706",
        },
        danger: {
          50: "#FEF2F2",
          500: "#EF4444",
          600: "#DC2626",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "ui-sans-serif", "sans-serif"],
      },
      fontSize: {
        "display-sm": ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-md": ["2.75rem", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-xl": ["4.25rem", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        /* Soft, layered shadows – no harsh black */
        soft: "0 1px 2px 0 rgb(26 26 46 / 0.04), 0 4px 16px -4px rgb(26 26 46 / 0.08)",
        card: "0 1px 3px 0 rgb(26 26 46 / 0.05), 0 12px 32px -12px rgb(60 60 85 / 0.16)",
        lift: "0 2px 6px 0 rgb(26 26 46 / 0.06), 0 24px 48px -16px rgb(76 49 180 / 0.28)",
        "brand-glow": "0 10px 30px -8px rgb(118 85 232 / 0.55)",
        "brand-ring": "0 0 0 1px rgb(118 85 232 / 0.16)",
        inset: "inset 0 1px 0 0 rgb(255 255 255 / 0.6)",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgb(26 26 46 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(26 26 46 / 0.05) 1px, transparent 1px)",
        "brand-radial":
          "radial-gradient(circle at 50% 0%, rgba(118,85,232,0.18), transparent 60%)",
        "brand-gradient": "linear-gradient(135deg, #7655E8 0%, #6040D5 55%, #4E31B4 100%)",
        "brand-soft": "linear-gradient(135deg, #F6F3FF 0%, #EFEAFF 50%, #FFFFFF 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.1)", opacity: "0" },
          "100%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "grow-bar": {
          "0%": { width: "0%" },
          "100%": { width: "var(--bar-width, 100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.5s ease-out both",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 3s cubic-bezier(0.24, 0, 0.38, 1) infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "grow-bar": "grow-bar 1.1s cubic-bezier(0.22, 1, 0.36, 1) both",
        marquee: "marquee 32s linear infinite",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
