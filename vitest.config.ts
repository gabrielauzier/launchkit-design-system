import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    // None of the package's CSS affects what the tests assert, so skip the
    // Tailwind transform and keep the suite fast.
    css: false,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
