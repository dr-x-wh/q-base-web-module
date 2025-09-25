import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from "vite-plugin-dts"

export default defineConfig({
    plugins: [vue(), dts({insertTypesEntry: true})], build: {
        lib: {
            entry: "src/index.ts", name: "QBaseWebModule", formats: ["es", "cjs"], fileName: (format) => `q-base-web-module-lib.${format}.js`
        }, rollupOptions: {
            external: ["vue"], output: {
                globals: {
                    vue: "Vue"
                }
            }
        }
    }
})
