/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Black & Gold palette
        'brand-black':      '#0d0d0d',   // deep black — dark sections
        'brand-dark':       '#1a1a1a',   // slightly lighter black — footer
        'brand-gold':       '#c8a96e',   // warm gold — accent color
        'brand-gold-dark':  '#a8893e',   // dark gold — hover state
        'brand-offwhite':   '#f5f5f5',   // light gray — light section bg
        'brand-pale':       '#f0f0f0',   // subtle gray — alternate bg
        'brand-text':       '#2d2d2d',   // near-black for body text
        'brand-muted':      '#6b7280',   // gray for secondary text
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
    },
  },
  plugins: [],
}
