import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  base : '/',
  plugins: [react()],
  resolve: {
    alias: {
      // "@/components/ui/Card" -> "src/components/ui/Card"
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
