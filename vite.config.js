import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'

// Estilo del texto previo dentro del HTML: se ve bien aunque el CSS o el JS tarden o fallen.
const estiloPrevio = {
  name: 'estilo-previo',
  transformIndexHtml: () => [{
    tag: 'style',
    children: readFileSync(new URL('./src/previa.css', import.meta.url), 'utf8').replace(/\/\*.*?\*\//gs, '').replace(/\n/g, ''),
    injectTo: 'head-prepend',
  }],
}

export default defineConfig({
  plugins: [estiloPrevio],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        'mi-distrito': fileURLToPath(new URL('./mi-distrito/index.html', import.meta.url)),
      },
    },
  },
})
