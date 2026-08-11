import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   // 🟢 ADD THIS LINE: (Replace "my-portfolio" with your exact GitHub repository name)
//   base: '/my-portfolio/', 
// }) 

export default defineConfig({
  plugins: [react()],
  base: '/my-portfolio/', // Replace 'portfolio' with your exact GitHub repository name
})
