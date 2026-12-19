import { vi } from 'vitest';
import { SYSTEM_COLOR_SCHEME, type ColorScheme } from '@utils/color-scheme';

// O jsdom não tem matchMedia nem carrega o index.html, de onde vem a <meta>
export function stubColorSchemeEnvironment(systemScheme: ColorScheme): void {
  vi.stubGlobal('matchMedia', () => ({ matches: systemScheme === 'dark' }));
  document.head.innerHTML = `<meta name="color-scheme" content="${SYSTEM_COLOR_SCHEME}">`;
}
