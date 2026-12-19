import { PDFDocument } from 'pdf-lib';
import { expect, inject, test } from 'vitest';
import { openResumePage, PDF_OPTIONS, PRINT_PAGE_OPTIONS } from '../scripts/lib/resume-page.ts';

const EXPECTED_PAGE_COUNT = 1;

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

test('todo o conteúdo do currículo cabe em uma página A4', async () => {
  const pageCount = await countResumePdfPages();
  expect(pageCount, `o PDF saiu com ${pageCount} páginas`).toBe(EXPECTED_PAGE_COUNT);
});
