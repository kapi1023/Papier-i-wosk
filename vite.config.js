import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' + hash router: działa na GitHub Pages pod dowolną ścieżką repo
export default defineConfig({ base: './', plugins: [vue()] })
