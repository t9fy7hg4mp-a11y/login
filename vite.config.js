import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { copyFileSync, existsSync, mkdirSync } from 'fs'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'cloudflare-pages-setup',
      closeBundle() {
        const distDir = resolve(__dirname, 'dist')
        const appDir = resolve(distDir, 'app')

        // Move Vue app to /app subdirectory
        if (existsSync(resolve(distDir, 'index.html'))) {
          mkdirSync(appDir, { recursive: true })

          // Move all assets to app/
          const files = ['index.html', 'assets']
          files.forEach(f => {
            const src = resolve(distDir, f)
            const dest = resolve(appDir, f)
            if (existsSync(src)) {
              require('fs').renameSync(src, dest)
            }
          })
        }

        // Copy preview.html as root index.html
        const previewSrc = resolve(__dirname, 'preview.html')
        const indexDest = resolve(distDir, 'index.html')
        if (existsSync(previewSrc)) {
          copyFileSync(previewSrc, indexDest)
        }

        // Copy _redirects to dist
        const redirectsSrc = resolve(__dirname, 'public/_redirects')
        const redirectsDest = resolve(distDir, '_redirects')
        if (existsSync(redirectsSrc)) {
          copyFileSync(redirectsSrc, redirectsDest)
        }
      }
    }
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  base: '/app/',
})