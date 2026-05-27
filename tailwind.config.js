/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#2A4AB0",
        brandDark: "#1F3A8F"
      },
      fontFamily: {
        app: ["Nunito", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        soft: "0 10px 25px -15px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
};
