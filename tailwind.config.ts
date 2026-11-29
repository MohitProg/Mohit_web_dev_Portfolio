import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    screens: {
      xs: "360px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        // Warm Botanical & Earthy Editorial Palette
        sand: {
          DEFAULT: "#EAE7DE", // Warm Sand (Main background)
          muted: "#E2DED2",   // Muted Beige (Alternate sections)
          dark: "#DDD7C8",    // Slightly darker beige (Notes)
          gold: "#D5C6A5",    // Muted Sand Gold (Subtle highlights)
        },
        cream: "#F0EDE5",     // Warm Cream (Card background)
        charcoal: "#252A25",  // Deep Charcoal (Primary text)
        olive: {
          DEFAULT: "#62665E", // Muted Olive Grey (Secondary text)
          dark: "#4E524A",
        },
        botanical: {
          DEFAULT: "#355C45", // Botanical Green (Primary accent)
          hover: "#2A4B37",
          dark: "#22382B",    // Deep Botanical Green (Contact background)
          surface: "#1A281F", // Dark Earthy Green (Footer surface)
          light: "#E8EFEA",
        },
        terracotta: {
          DEFAULT: "#A65F43", // Soft Terracotta (Secondary accent)
          hover: "#8E4E35",
          light: "#F7ECE7",
        },
        stone: {
          DEFAULT: "#D2CCBE", // Warm Stone (Borders)
          border: "#D2CCBE",
          dark: "#BDB6A5",
        },

        // Shorthand editorial mappings
        editorial: {
          bg: "#EAE7DE",
          section: "#E2DED2",
          card: "#F0EDE5",
          text: "#252A25",
          muted: "#62665E",
          accent: "#355C45",
          secondary: "#A65F43",
          highlight: "#D5C6A5",
          border: "#D2CCBE",
        },

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      keyframes: {
        "drawer-in": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "drawer-out": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(100%)" },
        },
      },
      animation: {
        "drawer-in": "drawer-in 0.25s ease-out",
        "drawer-out": "drawer-out 0.2s ease-in",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
