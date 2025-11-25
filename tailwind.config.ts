import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
    "./lib/**/*.{js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f2f9ff",
          100: "#e0f2ff",
          200: "#b8e1ff",
          300: "#82c9ff",
          400: "#4aa9ff",
          500: "#1e86ff",
          600: "#0067e6",
          700: "#004db3",
          800: "#003680",
          900: "#00224d"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        space: ["var(--font-space-grotesk)", "var(--font-inter)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
