import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
  resolve: {
    alias: {
      '@coffee-break/game-state': path.resolve(__dirname, '../../packages/game-state/src'),
      '@coffee-break/audio': path.resolve(__dirname, '../../packages/audio/src'),
    },
  },
})
