import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Sem globals do Vitest, a Testing Library não registra a limpeza do DOM sozinha
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.body.className = '';
});
