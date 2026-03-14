import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0b1e3b",
          blueLight: "#162f57",
          gold: "#f2d16b",
          goldBright: "#ffd700",
        },

        background: {
          primary: "#ffffff",
          dark: "#0b1e3b",
        },

        text: {
          primary: "#111111",
          muted: "#6b7280",
        },
      },

      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "sans-serif"
        ],
      },

      container: {
        center: true,
        padding: "1.5rem",
        screens: {
          "2xl": "1280px",
        },
      },

      boxShadow: {
        card: "0 10px 25px rgba(0,0,0,0.08)",
        glow: "0 0 25px rgba(242, 209, 107, 0.4)",
      },

      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #0b1e3b, #162f57, #1e3a6d)",
        "gradient-gold":
          "linear-gradient(135deg, #f7d774, #ffd700, #f2c94c)",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },

  plugins: [],
};

export default config;
