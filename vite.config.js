import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Separa dependencias estables en chunks propios para maximizar el cache del navegador.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (/[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) {
              return 'react-vendor';
            }
            if (/[\\/](lucide-react|react-calendar|react-helmet-async)[\\/]/.test(id)) {
              return 'ui-vendor';
            }
            return 'vendor';
          }
        },
      },
    },
  },
})
