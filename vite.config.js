import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages: set base to '/REPO_NAME/' when deploying to username.github.io/REPO_NAME
// For snakhate.github.io repo: use base: '/'
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES === 'true' ? '/portfolio/' : '/',
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
