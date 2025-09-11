/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
       "node_modules/flowbite-react/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
      container: {
        center: true,         // Centers container
        padding: '1rem',      // Default padding (16px)
        screens: {            // Customize breakpoints
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1400px",
        },
      },
      extend: {},
    },
     plugins: [
    require("flowbite/plugin")
  ],
  }
  