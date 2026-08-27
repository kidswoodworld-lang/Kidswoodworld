/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // --- Kids Wood World design tokens ---
        paper: "#FBF3E7",   // warm paper/cream background, like fresh sanded pine
        ink: "#2B2140",     // deep plum-black, used instead of pure black for warmth
        sky: "#3FA9DC",     // halo blue, from the "K" in the logo
        sun: "#F6B93B",     // sunshine yellow, from the "O" in the logo
        coral: "#F0533D",   // coral red, from the "D" in the logo
        leaf: "#4CAF6D",    // leaf green, from "world"
        wood: {
          light: "#E8C9A0",
          DEFAULT: "#B97A4B",
          dark: "#7A4E2E",
        },
      },
      fontFamily: {
        display: ["var(--font-baloo)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      borderRadius: {
        blob: "42% 58% 63% 37% / 41% 45% 55% 59%",
      },
      keyframes: {
        bob: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%": { transform: "translateY(-10px) rotate(1deg)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        drift: {
          "0%, 100%": { transform: "translateX(0px)" },
          "50%": { transform: "translateX(14px)" },
        },
      },
      animation: {
        bob: "bob 4.5s ease-in-out infinite",
        "bob-slow": "bob 6.5s ease-in-out infinite",
        "spin-slow": "spinSlow 18s linear infinite",
        drift: "drift 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
