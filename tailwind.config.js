/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Paleta "Constructivo pro" ────────────────────────────────────
        // Neutros cálidos (stone) para casi toda la interfaz.
        // brand: ámbar quemado — ÚNICO acento, reservado para CTAs y énfasis.
        // alerta: rojo crítico — solo para desviaciones y errores reales.
        // Nada de verdes/cianes/violetas decorativos (casi monocromo).
        brand: {
          50: '#fdf9f2',
          100: '#f9efe0',
          200: '#f1dcbc',
          300: '#e6c089',
          400: '#d99e4f',
          500: '#c9822b',
          600: '#b56d1a',
          700: '#935616',
          800: '#774618',
          900: '#633c17',
        },
        alerta: {
          DEFAULT: '#b91c1c',
          light: '#fef2f2',
          border: '#fecaca',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        display: ['"Century Schoolbook"', '"New Century Schoolbook"', '"TeX Gyre Schola"', 'Georgia', 'serif'],
      },
      boxShadow: {
        // Sombras discretas de grafito, sin brillos de color.
        card: '0 1px 2px 0 rgb(28 25 23 / 0.05), 0 1px 3px 0 rgb(28 25 23 / 0.07)',
        pop: '0 6px 16px -4px rgb(28 25 23 / 0.12)',
      },
    },
  },
  plugins: [],
}
