/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#050507",
        space: "#0a0b10",
        surface: {
          1: "#111218",
          2: "#181920",
          3: "#1e1f28",
        },
        cyan: "#00e5ff",
        purple: "#a855f7",
        emerald: "#10b981",
        amber: "#f59e0b",
        text: {
          primary: "#f0f2f5",
          secondary: "#9ca3af",
          tertiary: "#6b7280",
          disabled: "#4b5563",
        },
        border: {
          default: "rgba(255,255,255,0.06)",
          hover: "rgba(0,229,255,0.3)",
          active: "rgba(0,229,255,0.6)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "Space Grotesk", "Inter", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "Fira Code", "monospace"],
      },
      fontSize: {
        "overline": ["12px", "1.4"],
        "caption": ["14px", "1.5"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
        full: "9999px",
      },
      maxWidth: {
        container: "1280px",
      },
      spacing: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "24px",
        6: "32px",
        7: "48px",
        8: "64px",
        9: "96px",
        10: "128px",
        11: "160px",
        12: "200px",
      },
      boxShadow: {
        "glow-cyan": "0 0 40px rgba(0,229,255,0.15)",
        "glow-purple": "0 0 40px rgba(168,85,247,0.15)",
        card: "0 4px 24px rgba(0,0,0,0.4)",
        elevated: "0 12px 48px rgba(0,0,0,0.6)",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
      animation: {
        "gradient-shift": "gradientShift 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "bounce-slow": "bounceSlow 2s infinite",
      },
    },
  },
  plugins: [],
};