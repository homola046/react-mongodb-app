import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react({
      fastRefresh: true,
      babel: {
        plugins: ['babel-plugin-react-compiler'],
        parserOpts: {
          plugins: ['jsx']
        },
      },
    }),
  ],
  base: '/',
  build: {
    manifest: true,
    outDir: 'dist',    // Output directory
    sourcemap: false,
    chunkSizeWarningLimit: 2000
  },
  server: {
    strictPort: true,
    open: true,
    hmr: true,
    host: true,
    sourcemapIgnoreList: (sourcePath) => {
      // Ignore vendor source maps
      return sourcePath.includes('vendor/source-map');
    },
    proxy: {
      '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
          secure: false,
      },
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom']
  },
  resolve: {
    alias: {
      './source-map-data.json': '/src/source-map-data.json'
    }
  },
})