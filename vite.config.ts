import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // ważne dla GitHub Pages: aplikacja jest serwowana spod /CopilotArenaPart2/
  base: '/CopilotArenaPart2/',
})
