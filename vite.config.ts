import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({
      // Whether to polyfill specific globals
      globals: {
        Buffer: true, // can also be 'build', 'dev', or false
        global: true,
        process: true,
      },
    }),
  ],
  server: {
    port: 3000,
  },
  resolve: {
    // This forces Vite to use the same copy of React for every dependency
    dedupe: ['react', 'react-dom', 'react-router-dom', '@mui/material', 'i18next', 'react-i18next'],
  },
  optimizeDeps: {
    include: ['i18next-http-backend'],
  },
})
