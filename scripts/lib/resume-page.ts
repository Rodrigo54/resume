import { chromium, type Browser, type Page } from 'playwright';
import { build, preview, type PreviewServer } from 'vite';
import { fileURLToPath } from 'node:url';

export const PROJECT_ROOT = fileURLToPath(new URL('../..', import.meta.url));

// Mesmas opções no script de PDF e no teste A4: o teste valida exatamente o arquivo entregue
export const PDF_OPTIONS = {
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
} as const;

// Na impressão o viewport não define a largura da folha (o @page define), mas fixá-lo evita variação
export const PRINT_PAGE_OPTIONS = { width: 1440, height: 900, deviceScaleFactor: 1 };

// O snapshot do README e o PDF usam o tema claro (o padrão do app é o escuro)
const RESUME_THEME = 'light';
const THEME_STORAGE_KEY = 'theme';
const REQUIRED_FONT_FAMILIES = ['Noto Sans', 'Roboto Slab'];

export interface ResumeServer {
  url: string;
  close: () => Promise<void>;
}

export interface PageOptions {
  width: number;
  height: number;
  deviceScaleFactor: number;
}

export interface ResumePage {
  page: Page;
  close: () => Promise<void>;
}

export async function startResumeServer(): Promise<ResumeServer> {
  await build({ root: PROJECT_ROOT, logLevel: 'warn' });
  const server = await preview({ root: PROJECT_ROOT, logLevel: 'warn', preview: { port: 0 } });
  return { url: getServerUrl(server), close: () => server.close() };
}

function getServerUrl(server: PreviewServer): string {
  const url = server.resolvedUrls?.local[0];
  if (!url) {
    throw new Error('O vite preview não informou a URL local do servidor.');
  }
  return url;
}

export async function openResumePage(url: string, options: PageOptions): Promise<ResumePage> {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await createThemedPage(browser, options);
    await page.goto(url, { waitUntil: 'networkidle' });
    await assertFontsLoaded(page);
    return { page, close: () => browser.close() };
  } catch (error) {
    await browser.close();
    throw error;
  }
}

async function createThemedPage(browser: Browser, options: PageOptions): Promise<Page> {
  const { width, height, deviceScaleFactor } = options;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor });
  await context.addInitScript(
    ([key, theme]) => localStorage.setItem(key, theme),
    [THEME_STORAGE_KEY, RESUME_THEME],
  );
  return context.newPage();
}

// Com a fonte de fallback as linhas quebram diferente e a contagem de páginas muda sem aviso.
// Não usa document.fonts.check(): ele retorna true para uma família que nem foi declarada.
async function assertFontsLoaded(page: Page): Promise<void> {
  const missingFamilies = await page.evaluate(async (families) => {
    await document.fonts.ready;
    const loadedFamilies = new Set(
      [...document.fonts]
        .filter((face) => face.status === 'loaded')
        .map((face) => face.family.replaceAll('"', '')),
    );
    return families.filter((family) => !loadedFamilies.has(family));
  }, REQUIRED_FONT_FAMILIES);
  if (missingFamilies.length > 0) {
    throw new Error(`Fontes não carregadas: ${missingFamilies.join(', ')}`);
  }
}
