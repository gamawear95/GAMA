import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-rubik)', 'sans-serif'],
      },
      colors: {
        warm: {
          bg: '#f2f0ee',
          bgAlt: '#f4f3f1',
          card: '#faf9f7',
          white: '#ffffff',
          taupe: {
            light: '#c7b8a7',
            medium: '#b8a999',
            dark: '#a8957c',
          },
          text: {
            dark: '#2b2b2a',
            medium: '#3a3a38',
          },
          beige: {
            light: '#e8e4df',
            medium: '#d4cdc4',
            dark: '#c4b8ab',
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;

