import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project URL: https://USERNAME.github.io/hr-center-2/
// If you rename the repository, update this base path to match.
export default defineConfig({
  plugins: [react()],
  base: '/hr-center-2/',
})