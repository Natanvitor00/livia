import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  
  // Root directory (onde o index.html está localizado)
  root: path.resolve(__dirname, 'client'),
  
  // Public directory para assets estáticos
  publicDir: path.resolve(__dirname, 'client/public'),
  
  // Diretório de output do build
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    sourcemap: true,
  },
  
  // Path aliases
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client/src'),
    },
  },
  
  // Configuração do servidor de desenvolvimento
  server: {
    port: 5173,
    strictPort: false,
    host: true,
    open: true,
  },
})
