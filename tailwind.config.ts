import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { paper: '#f6f3ec', ink: '#1e2420', pine: '#1f4939', accent: '#c9ee84', muted: '#777e75' },
    fontFamily: { sans: ['Arial', 'Helvetica', 'sans-serif'], serif: ['Georgia', 'Times New Roman', 'serif'] },
  } },
  plugins: [],
};
export default config;
