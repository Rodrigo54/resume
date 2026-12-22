import type { Page } from 'playwright';
import { describe, expect, inject, test } from 'vitest';
import { openResumePage, PRINT_PAGE_OPTIONS, type PageOptions } from '../scripts/lib/resume-page.ts';

const MIN_TEXT_CONTRAST = 4.5;
// Títulos grandes em negrito, ícones e contornos (WCAG 1.4.3 e 1.4.11)
const MIN_LARGE_CONTRAST = 3;
const MAX_RGB_CHANNEL = 255;

const CONTRAST_PAIRS = [
  { foreground: 'text', background: 'paper', minimum: MIN_TEXT_CONTRAST },
  { foreground: 'text-soft', background: 'paper', minimum: MIN_TEXT_CONTRAST },
  { foreground: 'accent', background: 'paper', minimum: MIN_TEXT_CONTRAST },
  { foreground: 'accent', background: 'tag', minimum: MIN_TEXT_CONTRAST },
  { foreground: 'on-accent', background: 'accent', minimum: MIN_LARGE_CONTRAST },
  { foreground: 'accent', background: 'backdrop-start', minimum: MIN_LARGE_CONTRAST },
  { foreground: 'accent', background: 'backdrop-end', minimum: MIN_LARGE_CONTRAST },
  { foreground: 'scrollbar-thumb', background: 'scrollbar-track', minimum: MIN_LARGE_CONTRAST },
];

const LIGHT_PAPER = 'rgb(255, 255, 255)';
const DARK_PAPER = 'rgb(38, 38, 38)';

async function withResumePage(
  colorScheme: NonNullable<PageOptions['colorScheme']>,
  run: (page: Page) => Promise<void>,
): Promise<void> {
  const resumePage = await openResumePage(inject('resumeUrl'), { ...PRINT_PAGE_OPTIONS, colorScheme });
  try {
    await run(resumePage.page);
  } finally {
    await resumePage.close();
  }
}

// Cor final no navegador, depois de o build converter o light-dark()
function resolveColor(page: Page, token: string): Promise<string> {
  return page.evaluate((name) => {
    const probe = document.body.appendChild(document.createElement('i'));
    probe.style.color = `var(--color-${name}, transparent)`;
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  }, token);
}

// O navegador devolve o color-mix() como color(srgb …), com canais de 0 a 1, e as demais cores como rgb(), de 0 a 255
function parseSrgbChannels(color: string): number[] {
  const rgb = color.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
  if (rgb) {
    return rgb.slice(1).map((channel) => Number(channel) / MAX_RGB_CHANNEL);
  }
  const srgb = color.match(/^color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)\)$/);
  if (srgb) {
    return srgb.slice(1).map(Number);
  }
  throw new Error(`Cor fora dos formatos rgb() e color(srgb) opacos: ${color}`);
}

function getLuminance(color: string): number {
  const [red, green, blue] = parseSrgbChannels(color).map((value) => {
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function getContrast(foreground: string, background: string): number {
  const [darker, lighter] = [getLuminance(foreground), getLuminance(background)].sort((a, b) => a - b);
  return (lighter + 0.05) / (darker + 0.05);
}

describe.each(['light', 'dark'] as const)('tema %s', (colorScheme) => {
  test('todos os pares de cor têm o contraste mínimo', async () => {
    await withResumePage(colorScheme, async (page) => {
      for (const { foreground, background, minimum } of CONTRAST_PAIRS) {
        const contrast = getContrast(await resolveColor(page, foreground), await resolveColor(page, background));
        expect(contrast, `${foreground} sobre ${background}`).toBeGreaterThanOrEqual(minimum);
      }
    });
  });
});

describe('escolha do tema', () => {
  test('segue o sistema, inclusive quando ele muda com a página aberta', async () => {
    await withResumePage('dark', async (page) => {
      expect(await resolveColor(page, 'paper')).toBe(DARK_PAPER);
      await page.emulateMedia({ colorScheme: 'light' });
      expect(await resolveColor(page, 'paper')).toBe(LIGHT_PAPER);
    });
  });

  test('a escolha do botão continua valendo ao recarregar, e a impressão sai sempre clara', async () => {
    await withResumePage('light', async (page) => {
      const button = page.getByRole('button', { name: 'Alternar tema' });
      const lightIcon = await button.locator('span:visible').innerHTML();
      await button.click();
      await page.reload();
      expect(await resolveColor(page, 'paper')).toBe(DARK_PAPER);
      expect(await button.locator('span:visible').innerHTML()).not.toBe(lightIcon);
      await page.emulateMedia({ media: 'print' });
      expect(await resolveColor(page, 'paper')).toBe(LIGHT_PAPER);
    });
  });

  test('com o sistema escuro, a impressão também sai clara', async () => {
    await withResumePage('dark', async (page) => {
      await page.emulateMedia({ media: 'print' });
      expect(await resolveColor(page, 'paper')).toBe(LIGHT_PAPER);
    });
  });
});

test('o foco pelo teclado mostra um contorno visível', async () => {
  await withResumePage('light', async (page) => {
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => {
      const { outlineStyle, outlineColor } = getComputedStyle(document.activeElement!);
      return { tag: document.activeElement!.tagName, outlineStyle, outlineColor };
    });
    expect(outline).toEqual({ tag: 'BUTTON', outlineStyle: 'solid', outlineColor: await resolveColor(page, 'accent') });
  });
});
