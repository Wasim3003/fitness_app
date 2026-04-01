import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#1A0F0A",
        surface: "#22130D",
        "surface-2": "#2A180E",
        "surface-3": "#331D12",
        border: "rgba(255, 255, 255, 0.08)",
        "border-bright": "rgba(255, 255, 255, 0.15)",
        primary: "#f26c0d",
        "primary-dark": "#e05800",
        "primary-glow": "rgba(242, 108, 13, 0.2)",
        "primary-glow-bright": "rgba(242, 108, 13, 0.4)",
        muted: "#6b7280",
        "muted-foreground": "#9ca3af",
        text: "#FFFFFF",
        "text-secondary": "#B3A9A3",
        success: "#22C55E",
        warning: "#F59E0B",
        info: "#3B82F6",
        danger: "#EF4444",
        "background-light": "#f8f7f5",
        "background-dark": "#221710",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        display: ["Space Grotesk", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-hero":
          "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(249, 115, 22, 0.2) 0%, transparent 60%), linear-gradient(180deg, #0a0a0a 0%, #1a0800 50%, #0a0a0a 100%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
        "orange-glow":
          "radial-gradient(circle at center, rgba(249,115,22,0.2) 0%, transparent 70%)",
      },
      boxShadow: {
        "orange-sm": "0 0 10px rgba(249, 115, 22, 0.2)",
        "orange-md": "0 0 20px rgba(249, 115, 22, 0.3)",
        "orange-lg": "0 0 40px rgba(249, 115, 22, 0.2)",
        "card": "0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.05)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.5), 0 0 20px rgba(249, 115, 22, 0.1)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-orange": "pulseOrange 2s ease-in-out infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "streak-glow": "streakGlow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseOrange: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(249, 115, 22, 0.2)" },
          "50%": { boxShadow: "0 0 40px rgba(249, 115, 22, 0.5)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        streakGlow: {
          "0%, 100%": { filter: "drop-shadow(0 0 6px rgba(249, 115, 22, 0.8))" },
          "50%": { filter: "drop-shadow(0 0 16px rgba(249, 115, 22, 1))" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
