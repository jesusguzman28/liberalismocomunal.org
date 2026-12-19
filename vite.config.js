import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        'mi-distrito': fileURLToPath(new URL('./mi-distrito/index.html', import.meta.url)),
      },
    },
  },
})
