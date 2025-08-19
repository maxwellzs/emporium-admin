import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {resolve} from 'path'

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue()],
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, 'index.html'),
                main: resolve(__dirname, 'main.html'),
            }
        }
    }
})
