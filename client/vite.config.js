import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // react-helmet-async is CommonJS; bundle it so the prerender script can import it.
  ssr: { noExternal: ['react-helmet-async'] },
  server: {
    proxy: {
      '/chatbot': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
      '/contact/message': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
})
