import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes every asset URL relative, so the build works on GitHub Pages
// whether it is served at  user.github.io/  or  user.github.io/repo-name/
export default defineConfig({
  base: './',
  plugins: [react()],
})
