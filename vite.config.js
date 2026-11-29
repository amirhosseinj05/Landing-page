import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // TODO: uncomment the line below if you deploy to GitHub Pages
  // (set it to your repo name, e.g. base: '/amir-landing-page/')
  // base: '/',
})
