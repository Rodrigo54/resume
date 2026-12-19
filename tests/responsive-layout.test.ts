import type { Page } from 'playwright';
import { expect, inject, test } from 'vitest';
import { openResumePage } from '../scripts/lib/resume-page.ts';

const VIEWPORT_HEIGHT = 800;
const NARROWEST_PHONE_WIDTH = 320;
const PHONE_WIDTH = 360;
// Barra inferior do Chrome no iPhone (~50px) mais a área do indicador de início (34px)
const BROWSER_BAR_HEIGHT = 84;
const SMALL_TABLET_WIDTH = 768;
const LAST_SINGLE_COLUMN_WIDTH = 1023;
const FIRST_TWO_COLUMNS_WIDTH = 1024;
// Uma linha de texto ocupa 20px; duas, 40px
const MAX_SINGLE_LINE_HEIGHT = 30;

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

test.each([PHONE_WIDTH, SMALL_TABLET_WIDTH, LAST_SINGLE_COLUMN_WIDTH, FIRST_TWO_COLUMNS_WIDTH])(
  'com %ipx de largura, a página não rola na horizontal',
  async (width) => {
    await withPageWidth(width, async (page) => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  },
);

test('celulares e tablets pequenos têm uma coluna, e a partir de 1024px são duas', async () => {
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

function readPeriods(page: Page): Promise<{ text: string; height: number }[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('article p:has(time)')]
      .filter((period) => period.checkVisibility())
      .map((period) => ({ text: period.innerText, height: period.getBoundingClientRect().height })),
  );
}

test.each([
  { width: NARROWEST_PHONE_WIDTH, isShort: true },
  { width: PHONE_WIDTH, isShort: true },
  { width: SMALL_TABLET_WIDTH, isShort: false },
  { width: FIRST_TWO_COLUMNS_WIDTH, isShort: false },
])('com $width px de largura, cada período cabe em uma linha', async ({ width, isShort }) => {
  await withPageWidth(width, async (page) => {
    const periods = await readPeriods(page);
    expect(periods.length).toBeGreaterThan(0);
    for (const { text, height } of periods) {
      expect(height, text).toBeLessThan(MAX_SINGLE_LINE_HEIGHT);
      expect(/\d{2}\/\d{4}/.test(text), text).toBe(isShort);
    }
  });
});

test('a impressão mostra o período por extenso mesmo a partir do celular', async () => {
  await withPageWidth(PHONE_WIDTH, async (page) => {
    await page.emulateMedia({ media: 'print' });
    const periods = await readPeriods(page);
    expect(periods.length).toBeGreaterThan(0);
    for (const { text } of periods) {
      expect(text).not.toMatch(/\d{2}\/\d{4}/);
    }
  });
});

test.each([PHONE_WIDTH, SMALL_TABLET_WIDTH])(
  'com %ipx de largura, o nome fica ao lado do avatar e o resumo na linha de baixo',
  async (width) => {
    await withPageWidth(width, async (page) => {
      const { avatar, name, summary } = await page.evaluate(() => {
        const readBox = (selector: string) => {
          const { left, right, top, bottom } = document.querySelector(selector)!.getBoundingClientRect();
          return { left, right, top, bottom };
        };
        return { avatar: readBox('header img'), name: readBox('header h1'), summary: readBox('header p') };
      });
      expect(name.left).toBeGreaterThan(avatar.right);
      expect(name.top).toBeLessThan(avatar.bottom);
      expect(summary.top).toBeGreaterThanOrEqual(Math.max(avatar.bottom, name.bottom));
      expect(summary.left).toBe(avatar.left);
    });
  },
);
