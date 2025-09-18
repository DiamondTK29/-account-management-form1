import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify' // Новый импорт
import { fileURLToPath, URL } from 'node:url' // Новый импорт для работы с путями

export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true }), // Новый плагин
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)), // Добавляем алиас
    },
  },
})
