/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
<<<<<<< ours
brand: {
  DEFAULT: "#0040a1",
  50: "#f5faff",
  100: "#e8f4fe",
  200: "#cfe8fb",
  300: "#a9d6f7",
  400: "#72bdee",
  500: "#0040a1",
  600: "#0040a1",
  700: "#0040a1",
  800: "#0040a1",
  900: "#0040a1",
},
=======
        brand: {
          DEFAULT: "#0040a1",
          50: "#f5faff",
          100: "#e8f4fe",
          200: "#cfe8fb",
          300: "#a9d6f7",
          400: "#72bdee",
          500: "#0040a1",
          600: "#0040a1",
          700: "#0040a1",
          800: "#0040a1",
          900: "#0040a1",
        },
>>>>>>> theirs
        ice: "#f4faff",
        ink: "#10243b",
      },
      fontFamily: {
        sans: ["var(--font-barlow)", "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
        heading: ["var(--font-lora)", "Georgia", "serif"],
      },
      boxShadow: {
        glass: "0 10px 40px -12px rgba(0,64,161, 0.25)",
        soft: "0 6px 24px -8px rgba(0,64,161, 0.18)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};