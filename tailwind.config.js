/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#002B22",
        accent: "#21F47A",
        "accent-secondary": "#16C96B",
        surface: "#EEF1F3",
        black: "#111111"
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "system-ui", "sans-serif"]
      },
      maxWidth: {
        container: "1440px"
      },
      borderRadius: {
        xl2: "1.75rem"
      }
    }
  },
  plugins: []
};
