/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1100px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        ink: "var(--color-text-main)",
        muted: "var(--color-text-secondary)",
        soft: "var(--color-bg-soft)",
        primary: "var(--color-primary)",
        pink: "var(--color-primary)",
        purple: "var(--color-primary)",
        rose: "var(--color-primary)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 6px 18px rgba(0, 0, 0, 0.05)",
        deep: "0 12px 30px rgba(0, 0, 0, 0.08)",
      },
      borderRadius: {
        "camp-lg": "22px",
        "camp-md": "16px",
        "camp-sm": "12px",
      },
      backgroundImage: {
        grad: "linear-gradient(135deg, var(--color-primary), var(--color-primary-hover))",
        "grad-soft": "var(--color-bg-soft)",
        "hero-grad":
          "linear-gradient(120deg, var(--color-primary), var(--color-primary-hover), var(--color-primary))",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        gradientMove: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        heroFade: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        floatSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        floatIcon: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        scrollCourses: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-soft": "floatSoft 9s ease-in-out infinite",
        "float-icon": "floatIcon 6s ease-in-out infinite",
        "gradient-move": "gradientMove 12s ease infinite",
        "hero-fade": "heroFade 1.2s ease forwards",
        blink: "blink 0.8s steps(2, start) infinite",
        "scroll-courses": "scrollCourses 25s linear infinite",
      },
    },
  },
  plugins: [],
}
