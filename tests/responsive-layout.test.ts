import type { Page } from 'playwright';
import { expect, inject, test } from 'vitest';
import { openResumePage } from '../scripts/lib/resume-page.ts';

const VIEWPORT_HEIGHT = 800;
const PHONE_WIDTH = 360;
// Barra inferior do Chrome no iPhone (~50px) mais a área do indicador de início (34px)
const BROWSER_BAR_HEIGHT = 84;
const LAST_SINGLE_COLUMN_WIDTH = 767;
const FIRST_TWO_COLUMNS_WIDTH = 768;

async function withPageWidth(width: number, run: (page: Page) => Promise<void>): Promise<void> {
  const options = { width, height: VIEWPORT_HEIGHT, deviceScaleFactor: 1 };
  const resumePage = await openResumePage(inject('resumeUrl'), options);
  try {
    await run(resumePage.page);
  } finally {
    await resumePage.close();
  }
}

function countColumns(page: Page): Promise<number> {
  return page.evaluate(() => {
    const lefts = [...document.querySelectorAll('main > *')].map((area) => area.getBoundingClientRect().left);
    return new Set(lefts.map(Math.round)).size;
  });
}

test.each([PHONE_WIDTH, LAST_SINGLE_COLUMN_WIDTH, FIRST_TWO_COLUMNS_WIDTH])(
  'com %ipx de largura, a página não rola na horizontal',
  async (width) => {
    await withPageWidth(width, async (page) => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  },
);

test('o celular tem uma coluna, e a partir de 768px são duas', async () => {
  await withPageWidth(LAST_SINGLE_COLUMN_WIDTH, async (page) => expect(await countColumns(page)).toBe(1));
  await withPageWidth(FIRST_TWO_COLUMNS_WIDTH, async (page) => expect(await countColumns(page)).toBe(2));
});

test('no celular, o contato vem após o cabeçalho e a frase do LinkedIn fecha a página', async () => {
  await withPageWidth(PHONE_WIDTH, async (page) => {
    const landmarks = ['h1', 'address', 'article', 'aside', 'main > :last-child'];
    const tops = await page.evaluate(
      (selectors) => selectors.map((selector) => document.querySelector(selector)!.getBoundingClientRect().top),
      landmarks,
    );
    expect(tops).toEqual(tops.toSorted((a, b) => a - b));
    expect(await page.locator('main > :last-child').innerText()).toContain('LinkedIn');
  });
});

test('no celular, sobra espaço no fim da página para a barra inferior do navegador', async () => {
  await withPageWidth(PHONE_WIDTH, async (page) => {
    const spaceBelowText = await page.evaluate(() => {
      const textBottom = document.querySelector('main > :last-child')!.getBoundingClientRect().bottom + window.scrollY;
      return document.documentElement.scrollHeight - textBottom;
    });
    expect(spaceBelowText).toBeGreaterThanOrEqual(BROWSER_BAR_HEIGHT);
  });
});
