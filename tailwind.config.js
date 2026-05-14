/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#0066FF", // Royal Blue for better contrast on light
        brandLight: "#E0F2FF",
        dark: "#0a0a0a",
        paper: "#FFFFFF",
        slate: "#F1F5F9",
      },
      fontFamily: {
        mono: ['"DM Mono"', 'monospace'],
        malayalam: ['"Noto Sans Malayalam"', 'sans-serif'],
      },
      keyframes: {
        scan: {
          '0%': { left: '-100%' },
          '100%': { left: '100%' },
        }
      },
      animation: {
        scan: 'scan 1.5s infinite',
      }
    },
  },
  plugins: [],
}
