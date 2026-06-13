/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef1f7',
          100: '#d6deec',
          200: '#aebdd9',
          300: '#7f95bf',
          400: '#516ca0',
          500: '#34507f',
          600: '#243a64',
          700: '#1b2c4d',
          800: '#141f38',
          900: '#0c1322',
          950: '#070b16',
        },
        gold: {
          50: '#fbf6e9',
          100: '#f5e9c4',
          200: '#ecd58e',
          300: '#e0bc5c',
          400: '#cfa23d',
          500: '#b8862e',
          600: '#966a24',
          700: '#744f1d',
          800: '#523818',
          900: '#332311',
        },
        parchment: {
          50: '#fefdfb',
          100: '#fbf8f1',
          200: '#f5efe1',
          300: '#ece2cc',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'seal-pattern':
          "radial-gradient(circle at 1px 1px, rgba(184,134,46,0.08) 1px, transparent 0)",
      },
      backgroundSize: {
        'seal-grid': '24px 24px',
      },
    },
  },
  plugins: [],
}
