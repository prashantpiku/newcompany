/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sovereign: {
          950: '#020704', /* Absolute Deepest Forest Obsidian */
          900: '#050E09', /* Primary Background */
          850: '#08140E', /* Elevated Surface */
          800: '#0E1F16', /* Card Surface */
          750: '#142A1E', /* Card Surface Hover */
          700: '#1C3829', /* Border Default */
          600: '#28523C', /* Border Highlight */
          emerald: '#10B981', /* Living Royal Emerald */
          mint: '#34D399', /* Vibrant Signal Emerald */
          gold: '#C5A059', /* Sovereign Burnished Gold */
          goldLight: '#E6CA85', /* Illuminated Gold */
          goldDark: '#9A7732', /* Antique Bronze */
          fog: '#E2E8F0', /* Slate fog text */
          muted: '#8CA395', /* Muted sage-slate */
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        royal: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
