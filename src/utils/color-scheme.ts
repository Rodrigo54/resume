export type ColorScheme = 'light' | 'dark';

// Mesma chave do script em index.html, que aplica a escolha antes da primeira pintura
export const COLOR_SCHEME_STORAGE_KEY = 'color-scheme';
export const SYSTEM_COLOR_SCHEME = 'light dark';

export function getColorSchemeMeta(): HTMLMetaElement {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    throw new Error('A página não tem a <meta name="color-scheme">.');
  }
  return meta;
}

function getSystemColorScheme(): ColorScheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getRenderedColorScheme(): ColorScheme {
  const { content } = getColorSchemeMeta();
  return content === 'light' || content === 'dark' ? content : getSystemColorScheme();
}

function pinColorScheme(scheme: ColorScheme): void {
  getColorSchemeMeta().content = scheme;
  localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, scheme);
}

function followSystemColorScheme(): void {
  getColorSchemeMeta().content = SYSTEM_COLOR_SCHEME;
  localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
}

export function toggleColorScheme(): void {
  const target = getRenderedColorScheme() === 'dark' ? 'light' : 'dark';
  // Voltar ao tema do sistema é desfazer a troca: fixá-lo impediria a página de acompanhar mudanças futuras
  if (target === getSystemColorScheme()) {
    followSystemColorScheme();
  } else {
    pinColorScheme(target);
  }
}

export function syncColorSchemeAcrossTabs(): void {
  window.addEventListener('storage', ({ key, newValue }) => {
    // key nula: outra aba limpou o localStorage inteiro
    if (key === COLOR_SCHEME_STORAGE_KEY || key === null) {
      getColorSchemeMeta().content = newValue ?? SYSTEM_COLOR_SCHEME;
    }
  });
}
