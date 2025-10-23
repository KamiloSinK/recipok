import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // Configuración para GitHub Pages
  base: process.env.NODE_ENV === 'production' ? '/recipok/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Generar sourcemaps para debugging
    sourcemap: false,
    // Optimizar para producción
    minify: 'terser',
    rollupOptions: {
      output: {
        // Organizar archivos por tipo
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    }
  }
})
