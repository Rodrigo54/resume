import { chromium, type Browser, type Page } from 'playwright';
import { build, preview, type PreviewServer } from 'vite';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSecurityHeaders } from './security-headers.ts';

export const PROJECT_ROOT = fileURLToPath(new URL('../..', import.meta.url));
const BUILD_DIR = join(PROJECT_ROOT, 'dist');

// Mesmas opções no script de PDF e no teste A4: o teste valida exatamente o arquivo entregue
export const PDF_OPTIONS = {
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
} as const;

// Na impressão o viewport não define a largura da folha (o @page define), mas fixá-lo evita variação
export const PRINT_PAGE_OPTIONS = { width: 1440, height: 900, deviceScaleFactor: 1 };

// O snapshot do README usa o tema claro; sem escolha salva, a página segue a preferência do sistema
const DEFAULT_COLOR_SCHEME = 'light';
const REQUIRED_FONT_FAMILIES = ['Noto Sans', 'Roboto Slab'];

export interface ResumeServer {
  url: string;
  close: () => Promise<void>;
}

export interface PageOptions {
  width: number;
  height: number;
  deviceScaleFactor: number;
  colorScheme?: 'light' | 'dark';
}

export interface ResumePage {
  page: Page;
  close: () => Promise<void>;
}

export async function startResumeServer(): Promise<ResumeServer> {
  await build({ root: PROJECT_ROOT, logLevel: 'warn' });
  const headers = await readSecurityHeaders(BUILD_DIR);
  const server = await preview({ root: PROJECT_ROOT, logLevel: 'warn', preview: { port: 0, headers } });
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
    const page = await createPage(browser, options);
    await page.goto(url, { waitUntil: 'networkidle' });
    await assertFontsLoaded(page);
    return { page, close: () => browser.close() };
  } catch (error) {
    await browser.close();
    throw error;
  }
}

async function createPage(browser: Browser, options: PageOptions): Promise<Page> {
  const { width, height, deviceScaleFactor, colorScheme = DEFAULT_COLOR_SCHEME } = options;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor, colorScheme });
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
