import { PDFDocument } from 'pdf-lib';
import { expect, inject, test } from 'vitest';
import { openResumePage, PDF_OPTIONS, PRINT_PAGE_OPTIONS } from '../scripts/lib/resume-page.ts';

const EXPECTED_PAGE_COUNT = 1;
// Uma linha de texto ocupa ~22px; folga maior que ~2 linhas já aparece como lacuna no fim da coluna
const MAX_COLUMN_SLACK_PX = 40;
// Folha A4 a 96 dpi: na mídia print o layout usa a largura da folha, então o viewport precisa ter esse tamanho
const A4_PAGE_OPTIONS = { width: 794, height: 1123, deviceScaleFactor: 1 };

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

async function measureColumnSlacks(): Promise<number[]> {
  const resumePage = await openResumePage(inject('resumeUrl'), A4_PAGE_OPTIONS);
  try {
    await resumePage.page.emulateMedia({ media: 'print' });
    return await resumePage.page.evaluate((pageHeight) => {
      const main = document.querySelector('main')!;
      const style = getComputedStyle(main);
      const usableHeight = pageHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      return [...main.children].map((column) => {
        const top = column.getBoundingClientRect().top;
        const bottom = Math.max(...[...column.children].map((child) => child.getBoundingClientRect().bottom));
        return Math.round(usableHeight - (bottom - top));
      });
    }, A4_PAGE_OPTIONS.height);
  } finally {
    await resumePage.close();
  }
}

test('todo o conteúdo do currículo cabe em uma página A4', async () => {
  const pageCount = await countResumePdfPages();
  expect(pageCount, `o PDF saiu com ${pageCount} páginas`).toBe(EXPECTED_PAGE_COUNT);
});

test('as duas colunas preenchem a página A4, sem lacuna no fim', async () => {
  const slacks = await measureColumnSlacks();
  for (const slack of slacks) {
    expect(slack, `folgas das colunas: ${slacks.join('px, ')}px`).toBeLessThanOrEqual(MAX_COLUMN_SLACK_PX);
  }
});
