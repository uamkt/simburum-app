import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        wine: { DEFAULT: "#7A1E2C", deep: "#5A1620", soft: "#9C3A48" },
        gold: { DEFAULT: "#D4A574", deep: "#B8893E", soft: "#E9C68F" },
        hanji: { DEFAULT: "#F5ECD5", soft: "#FCF6E9", deep: "#E8DEC5" },
        ink: { DEFAULT: "#1A1318", soft: "#555055", muted: "#8A8275" },
        dawn: "#1F2C44",
        magnolia: "#A78BBF",
        pine: "#88A48A"
      },
      fontFamily: {
        sans: ["Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "sans-serif"],
        serif: ["Noto Serif KR", "Nanum Myeongjo", "Batang", "serif"],
        mono: ["JetBrains Mono", "D2Coding", "Consolas", "monospace"]
      },
      maxWidth: { app: "480px", desk: "1200px" }
    }
  },
  plugins: []
};
export default config;
