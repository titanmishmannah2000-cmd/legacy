import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prefixer from 'postcss-prefix-selector'

// Each catalogue keeps its own stylesheet. At build time every rule in
// src/leather/styles.css is scoped to .theme-leather and every rule in
// src/sports/styles.css to .theme-sports, so the two designs never clash.
// Page-level selectors (:root, html, body) become the theme wrapper itself.
const scope = (prefix, file) =>
  prefixer({
    prefix: `.${prefix}`,
    includeFiles: [file],
    transform(p, selector, prefixed) {
      if (selector === ':root' || selector === 'html' || selector === 'body') return p
      if (selector.startsWith('::selection') || selector.startsWith(':focus-visible')) return `${p} ${selector}`
      return prefixed
    },
  })

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  css: {
    postcss: {
      plugins: [
        scope('theme-leather', /src[\\/]leather[\\/]styles\.css$/),
        scope('theme-sports', /src[\\/]sports[\\/]styles\.css$/),
      ],
    },
  },
})
