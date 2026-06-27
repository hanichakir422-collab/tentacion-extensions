import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black:   "#080808",
        rich:    "#111111",
        gold: {
          DEFAULT: "#C9A55A",
          light:   "#E0BF80",
          dark:    "#A8853A",
          xdark:   "#8C6A2A",
          pale:    "#F0E0C0",
        },
        ivory:   "#F8F5EF",
        warm:    "#F0EBE3",
        // backward compat aliases
        luxury: {
          DEFAULT: "#080808",
          soft:    "#111111",
          muted:   "#1A1A1A",
        },
        beige: {
          DEFAULT: "#E8DDD0",
          light:   "#F0EBE3",
          dark:    "#D4C5B2",
        },
        charcoal: { DEFAULT: "#080808" },
        brown:    { DEFAULT: "#7A5C43" },
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        playfair:  ["var(--font-playfair)", "Georgia", "serif"],
        sans:      ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        caps:    "0.10em",
        widest:  "0.18em",
        ultra:   "0.35em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
        out:    "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        400: "400ms",
        600: "600ms",
        800: "800ms",
        1200: "1200ms",
      },
      animation: {
        "pulse-glow":  "pulse-glow 2.8s ease-in-out infinite",
        float:         "float 3.2s ease-in-out infinite",
        "float-up":    "float-up 4s ease-in-out infinite",
        marquee:       "marquee 38s linear infinite",
        "marquee-rev": "marquee-rev 38s linear infinite",
        shimmer:       "shimmer 1.8s ease-in-out infinite",
        "fade-line":   "fade-line 1.2s var(--ease-luxury) forwards",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,165,90,0.4)" },
          "50%":      { boxShadow: "0 0 0 14px rgba(201,165,90,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to:   { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          from: { transform: "translateX(-50%)" },
          to:   { transform: "translateX(0)" },
        },
      },
      boxShadow: {
        luxury:    "0 4px 40px rgba(0,0,0,0.3)",
        "luxury-lg": "0 12px 80px rgba(0,0,0,0.5)",
        gold:      "0 4px 30px rgba(201,165,90,0.25)",
      },
    },
  },
  plugins: [],
} satisfies Config;
