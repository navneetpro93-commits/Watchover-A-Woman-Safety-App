import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Vite configuration for WatchOver project
export default defineConfig({
    plugins: [react()],

    server: {
        port: 5173,
        open: true
    },

    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.js',
    }
})