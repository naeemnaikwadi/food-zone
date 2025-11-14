/** @type {import('tailwindcss').Config} */
export default {
   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
   theme: {
      extend: {},
      colors: {
         white: "#ffffff",
         // Brand colors: blue primary, red accent
         blue: "#008ed3",
         red: "#8a281e",
         black: "#000000",
         gray: "#e5e5e5",
      },
   },
   plugins: [],
};
