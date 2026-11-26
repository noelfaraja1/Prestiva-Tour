/**
 * Tailwind settings for the Prestiva website.
 *
 * Build the stylesheet with:
 *   npx tailwindcss -c tailwind.prestiva.config.js -i resources/css/prestiva.css -o public/css/prestiva.css --minify
 * Add --watch while you work on the design.
 *
 * Colours come from CSS variables (see resources/css/prestiva.css), so light and dark mode
 * need no "dark:" classes: change the palette in one place.
 */
const withAlpha = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  darkMode: 'class',
  content: [
    './resources/views/**/*.blade.php',
    './public/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        bg: withAlpha('bg'),
        surface: withAlpha('surface'),
        ink: withAlpha('ink'),
        muted: withAlpha('muted'),
        line: withAlpha('line'),
        brand: withAlpha('brand'),
        'brand-ink': withAlpha('brand-ink'),
        accent: withAlpha('accent'),
        deep: withAlpha('deep'),
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(15 27 45 / 0.06), 0 8px 24px rgb(15 27 45 / 0.07)',
      },
      keyframes: {
        loadbar: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        loadbar: 'loadbar 5s linear forwards',
        rise: 'rise 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
