import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          blue: "#3B5BDB",
          dark: "#1e293b",
          vibrant: "#3d5af1",
          muted: "#4c6ef5",
          surface: "#f4f6fb",
        },
      },
      fontFamily: {
        sans: ["var(--font-noto-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.06), 0 8px 24px rgba(15, 23, 42, 0.06)",
        "card-hover": "0 4px 12px rgba(59, 91, 219, 0.12), 0 16px 40px rgba(15, 23, 42, 0.08)",
        nav: "0 1px 0 rgba(15, 23, 42, 0.06), 0 4px 16px rgba(15, 23, 42, 0.04)",
      },
      backgroundImage: {
        "footer-gradient": "linear-gradient(165deg, #3d5af1 0%, #2f4ac7 45%, #283593 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
