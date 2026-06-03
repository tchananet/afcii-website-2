import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2DB84B',
          dark: '#1A8C35',
        },
        accent: {
          DEFAULT: '#F97316',
          light: '#FED7AA',
        },
        neutral: {
          dark: '#1F2937',
        },
        text: {
          DEFAULT: '#374151',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;