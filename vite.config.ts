import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

/**
 * `virtual:private-contact` points at src/data/contact.private.ts while
 * running the dev server, and at an empty object in production builds, so
 * private details never end up in dist/.
 */
function privateContact(): Plugin {
  const id = 'virtual:private-contact'
  const stub = '\0' + id
  const file = fileURLToPath(new URL('./src/data/contact.private.ts', import.meta.url))
  let isDev = false
  return {
    name: 'private-contact',
    configResolved(config) {
      isDev = config.command === 'serve'
    },
    resolveId(source) {
      if (source !== id) return
      return isDev && existsSync(file) ? file : stub
    },
    load(resolved) {
      if (resolved === stub) return 'export default {}'
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    privateContact(),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
