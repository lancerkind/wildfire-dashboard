import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    tsconfigPaths: true,
  },
  optimizeDeps: {
    exclude: ['@arcgis/core'],
  },
  build: {
    rollupOptions: {
      external: [
        /^@arcgis\/core/,
      ],
    },
  },
})
