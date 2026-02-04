/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        love: "#ff5fa2",
        night: "#0f0c29",
        rose: "#ff7ab6"
      },
      fontFamily: {
        romantic: ["'Playfair Display', serif"]
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" }
        }
      }
    }
  },
  plugins: []
}
