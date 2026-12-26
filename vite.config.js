import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  build: {
    rollupOptions: {
      output: {
        // Fixed addresses: the staff app copies these files for online signing.
        assetFileNames: ({ originalFileNames }) =>
          originalFileNames[0]?.startsWith('documents/')
            ? 'documents/[name][extname]'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
})
