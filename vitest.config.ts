import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

const PDF_TEST_TIMEOUT_MS = 60_000;
// O globalSetup do project pdf faz o build de produção antes de subir o preview
const PDF_HOOK_TIMEOUT_MS = 180_000;

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: [
        {
          extends: true,
          test: {
            name: 'unit',
            environment: 'jsdom',
            include: ['src/**/*.test.{ts,tsx}'],
            setupFiles: ['src/test-setup.ts'],
          },
        },
        {
          test: {
            name: 'pdf',
            environment: 'node',
            include: ['tests/**/*.test.ts'],
            globalSetup: ['tests/global-setup.ts'],
            testTimeout: PDF_TEST_TIMEOUT_MS,
            hookTimeout: PDF_HOOK_TIMEOUT_MS,
          },
        },
      ],
    },
  }),
);
