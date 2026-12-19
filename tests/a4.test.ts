import { PDFDocument } from 'pdf-lib';
import type { Page } from 'playwright';
import { expect, inject, test } from 'vitest';
import { openResumePage, PDF_OPTIONS, PRINT_PAGE_OPTIONS, type PageOptions } from '../scripts/lib/resume-page.ts';

const EXPECTED_PAGE_COUNT = 1;
// Uma linha de texto ocupa ~22px; folga maior que ~2 linhas já aparece como lacuna no fim da coluna
const MAX_COLUMN_SLACK_PX = 40;
// Na A4 as colunas terminam na margem; a tolerância é só o arredondamento de px
const MARGIN_TOLERANCE_PX = 1;
// Sobra repartida entre as seções: acima disso, o espaço a mais aparece, e o certo é reequilibrar fonte e colunas
const MAX_EXTRA_SECTION_GAP_PX = 10;
// Folha A4 a 96 dpi: na mídia print o layout usa a largura da folha, então o viewport precisa ter esse tamanho
const A4_PAGE_OPTIONS = { width: 794, height: 1123, deviceScaleFactor: 1 };
// Área que o iOS deixa para a página na A4, em px do WebKit (1px = 0,8pt), medida no PDF de um iPhone com iOS 27
const IOS_PAGE_OPTIONS = { width: 699, height: 952, deviceScaleFactor: 1 };

async function countResumePdfPages(): Promise<number> {
  const resumePage = await openResumePage(inject('resumeUrl'), PRINT_PAGE_OPTIONS);
  try {
    const pdf = await resumePage.page.pdf(PDF_OPTIONS);
    const document = await PDFDocument.load(pdf);
    return document.getPageCount();
  } finally {
    await resumePage.close();
  }
}

// O Chrome descarta as regras do iOS, mas as mantém no CSSOM: o teste ativa exatamente as que vão no build
async function applyIosPrintRules(page: Page): Promise<void> {
  const hasIosRules = await page.evaluate(({ width, height }) => {
    const iosRules = [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules])
      .filter((rule) => rule instanceof CSSSupportsRule && rule.conditionText.includes('-webkit-touch-callout'))
      .flatMap((rule) => [...(rule as CSSSupportsRule).cssRules].map((innerRule) => innerRule.cssText));
    // A CSP da página bloqueia um <style> novo, mas não uma folha criada por script
    const sheet = new CSSStyleSheet();
    sheet.replaceSync([...iosRules, `@page { size: ${width}px ${height}px; margin: 0; }`].join('\n'));
    document.adoptedStyleSheets.push(sheet);
    return iosRules.length > 0;
  }, IOS_PAGE_OPTIONS);
  expect(hasIosRules, 'o build não tem as regras de impressão do iOS').toBe(true);
}

async function countIosPdfPages(): Promise<number> {
  const resumePage = await openResumePage(inject('resumeUrl'), IOS_PAGE_OPTIONS);
  try {
    await applyIosPrintRules(resumePage.page);
    const { printBackground, preferCSSPageSize } = PDF_OPTIONS;
    const document = await PDFDocument.load(await resumePage.page.pdf({ printBackground, preferCSSPageSize }));
    return document.getPageCount();
  } finally {
    await resumePage.close();
  }
}

async function measureColumnSlacks(
  pageOptions: PageOptions,
  preparePage?: (page: Page) => Promise<void>,
): Promise<number[]> {
  const resumePage = await openResumePage(inject('resumeUrl'), pageOptions);
  try {
    await preparePage?.(resumePage.page);
    await resumePage.page.emulateMedia({ media: 'print' });
    return await resumePage.page.evaluate((pageHeight) => {
      const main = document.querySelector('main')!;
      const style = getComputedStyle(main);
      const usableHeight = pageHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const contentTop = main.getBoundingClientRect().top + parseFloat(style.paddingTop);
      // Mede os textos, não as caixas: as áreas da grade esticam até o fim da página mesmo vazias
      const texts = [...main.querySelectorAll('h1, h2, h3, p, li, blockquote')].map((text) => text.getBoundingClientRect());
      const sideColumnLeft = main.querySelector('aside')!.getBoundingClientRect().left;
      const columns = [
        texts.filter(({ left }) => left < sideColumnLeft),
        texts.filter(({ left }) => left >= sideColumnLeft),
      ];
      return columns.map((column) => {
        const bottom = Math.max(...column.map((text) => text.bottom));
        return Math.round(usableHeight - (bottom - contentTop));
      });
    }, pageOptions.height);
  } finally {
    await resumePage.close();
  }
}

async function measureExtraSectionGaps(): Promise<number[]> {
  const resumePage = await openResumePage(inject('resumeUrl'), A4_PAGE_OPTIONS);
  try {
    await resumePage.page.emulateMedia({ media: 'print' });
    return await resumePage.page.evaluate(() =>
      [...document.querySelectorAll('article, aside')].flatMap((column) => {
        const sectionGap = parseFloat(getComputedStyle(column).rowGap);
        const sections = [...column.children].map((section) => section.getBoundingClientRect());
        return sections.slice(1).map(({ top }, index) => top - sections[index].bottom - sectionGap);
      }),
    );
  } finally {
    await resumePage.close();
  }
}

function expectFilledColumns(slacks: number[]): void {
  for (const slack of slacks) {
    expect(slack, `folgas das colunas: ${slacks.join('px, ')}px`).toBeLessThanOrEqual(MAX_COLUMN_SLACK_PX);
  }
}

test('todo o conteúdo do currículo cabe em uma página A4', async () => {
  const pageCount = await countResumePdfPages();
  expect(pageCount, `o PDF saiu com ${pageCount} páginas`).toBe(EXPECTED_PAGE_COUNT);
});

test('as duas colunas terminam exatamente na margem de baixo da página A4', async () => {
  for (const slack of await measureColumnSlacks(A4_PAGE_OPTIONS)) {
    expect(Math.abs(slack)).toBeLessThanOrEqual(MARGIN_TOLERANCE_PX);
  }
});

test('o espaço acrescentado entre as seções para preencher a página é discreto', async () => {
  for (const extraGap of await measureExtraSectionGaps()) {
    expect(extraGap).toBeLessThanOrEqual(MAX_EXTRA_SECTION_GAP_PX);
  }
});

test('impresso pelo iPhone, o currículo também cabe em uma página A4', async () => {
  expect(await countIosPdfPages()).toBe(EXPECTED_PAGE_COUNT);
});

test('impresso pelo iPhone, as duas colunas também preenchem a página', async () => {
  expectFilledColumns(await measureColumnSlacks(IOS_PAGE_OPTIONS, applyIosPrintRules));
});
