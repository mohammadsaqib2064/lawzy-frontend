import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        // Production mein console logs remove (development mein rahengi)
        drop_console: true,
        drop_debugger: true,
      },
    },
    // Source maps production mein disable (security aur size ke liye)
    sourcemap: false,
    // Chunk size optimization
    chunkSizeWarningLimit: 1000,
  },
})
