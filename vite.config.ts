import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { copyFileSync, mkdirSync, existsSync } from 'fs'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-manifest',
      writeBundle() {
        // Copy manifest.json
        copyFileSync('manifest.json', 'dist/manifest.json')
        
        // Copy assets folder if it exists
        if (existsSync('assets')) {
          mkdirSync('dist/assets', { recursive: true })
          const assets = ['icon16.png', 'icon48.png', 'icon128.png']
          assets.forEach(asset => {
            if (existsSync(`assets/${asset}`)) {
              copyFileSync(`assets/${asset}`, `dist/assets/${asset}`)
            }
          })
        }
        
        // Copy content CSS
        if (existsSync('src/content/content.css')) {
          copyFileSync('src/content/content.css', 'dist/content.css')
        }
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'src/popup/index.html'),
        content: resolve(__dirname, 'src/content/content-simple.ts'),
        background: resolve(__dirname, 'src/background/background.ts')
      },
      output: {
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === 'content') return 'content.js'
          if (chunkInfo.name === 'background') return 'background.js'
          return '[name].js'
        }
      }
    },
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2015'
  }
})
