import { describe, expect, test } from 'vitest';
import {
  COLOR_SCHEME_STORAGE_KEY,
  getColorSchemeMeta,
  syncColorSchemeAcrossTabs,
  SYSTEM_COLOR_SCHEME,
  toggleColorScheme,
} from '@utils/color-scheme';
import { stubColorSchemeEnvironment } from '@utils/color-scheme.fixture';

function getSavedColorScheme(): string | null {
  return localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
}

describe('toggleColorScheme', () => {
  test.each([
    { system: 'light', opposite: 'dark' },
    { system: 'dark', opposite: 'light' },
  ] as const)('com o sistema em $system, fixa $opposite e depois volta a seguir o sistema', ({ system, opposite }) => {
    stubColorSchemeEnvironment(system);
    toggleColorScheme();
    expect(getColorSchemeMeta().content).toBe(opposite);
    expect(getSavedColorScheme()).toBe(opposite);
    toggleColorScheme();
    expect(getColorSchemeMeta().content).toBe(SYSTEM_COLOR_SCHEME);
    expect(getSavedColorScheme()).toBeNull();
  });

  test('se o sistema passou a ser igual à escolha salva, o clique ainda mostra o oposto da tela', () => {
    stubColorSchemeEnvironment('dark');
    getColorSchemeMeta().content = 'dark';
    toggleColorScheme();
    expect(getColorSchemeMeta().content).toBe('light');
    expect(getSavedColorScheme()).toBe('light');
  });
});

describe('syncColorSchemeAcrossTabs', () => {
  test('acompanha a troca feita em outra aba e ignora outras chaves', () => {
    stubColorSchemeEnvironment('light');
    syncColorSchemeAcrossTabs();
    window.dispatchEvent(new StorageEvent('storage', { key: COLOR_SCHEME_STORAGE_KEY, newValue: 'dark' }));
    expect(getColorSchemeMeta().content).toBe('dark');
    window.dispatchEvent(new StorageEvent('storage', { key: 'other', newValue: 'x' }));
    expect(getColorSchemeMeta().content).toBe('dark');
    window.dispatchEvent(new StorageEvent('storage', { key: COLOR_SCHEME_STORAGE_KEY, newValue: null }));
    expect(getColorSchemeMeta().content).toBe(SYSTEM_COLOR_SCHEME);
  });
});
