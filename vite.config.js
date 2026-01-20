import { defineConfig } from 'vite'
import react from '@vitejs/react-refresh'

export default defineConfig({
  plugins: [react()],
  base: '/catalogo-produtos/', // Adicione esta linha com o nome exato do seu repo
})