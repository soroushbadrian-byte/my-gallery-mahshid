import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/my-gallery-mahshid/',
  plugins: [react()],
})
