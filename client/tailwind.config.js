/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        telugu: ["'Noto Sans Telugu'", "sans-serif"],
      },
      animation: {
        "slide-in-right": "slideInRight 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        "slide-in-left": "slideInLeft 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        "fade-up": "fadeUp 0.3s ease-out",
        "pulse-dot": "pulseDot 1.4s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "glow": "glow 2s ease-in-out infinite",
      },
      keyframes: {
        slideInRight: {
          "0%": { opacity: 0, transform: "translateX(20px) scale(0.95)" },
          "100%": { opacity: 1, transform: "translateX(0) scale(1)" },
        },
        slideInLeft: {
          "0%": { opacity: 0, transform: "translateX(-20px) scale(0.95)" },
          "100%": { opacity: 1, transform: "translateX(0) scale(1)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        pulseDot: {
          "0%, 60%, 100%": { transform: "scale(1)", opacity: 0.5 },
          "30%": { transform: "scale(1.4)", opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(99,102,241,0.4)" },
          "50%": { boxShadow: "0 0 20px rgba(99,102,241,0.8)" },
        },
      },
      backdropBlur: { xs: "2px" },
      colors: {
        slate: {
          950: "#020817",
        },
      },
    },
  },
  plugins: [],
};
