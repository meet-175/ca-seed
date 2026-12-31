import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(process.cwd(), '.') } },
  test: {
    environment: 'jsdom',
    include: ['scripts/tests/**/*.test.{ts,tsx}'],
    testTimeout: 120000,
    css: false,
    pool: 'forks',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: [
        'src/components/final-engine/scoring.ts',
        'src/components/final-engine/storage.ts',
        'src/data/specializedRegistry.ts',
        'src/data/caGamesCatalog.ts',
      ],
      thresholds: {
        lines: 60,
      },
    },
  },
});
