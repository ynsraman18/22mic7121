import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configured to run strictly on port 3000 as required
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
