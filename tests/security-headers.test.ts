import type { Page } from 'playwright';
import { expect, inject, test } from 'vitest';
import { openResumePage, PRINT_PAGE_OPTIONS } from '../scripts/lib/resume-page.ts';

async function withResumePage(run: (page: Page) => Promise<void>): Promise<void> {
  const resumePage = await openResumePage(inject('resumeUrl'), PRINT_PAGE_OPTIONS);
  try {
    await run(resumePage.page);
  } finally {
    await resumePage.close();
  }
}

test('a página funciona inteira sem violar a política de segurança', async () => {
  await withResumePage(async (page) => {
    const errors: string[] = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    await page.reload({ waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Alternar tema' }).click();
    await page.reload({ waitUntil: 'networkidle' });
    expect(await page.locator('meta[name="color-scheme"]').getAttribute('content')).toBe('dark');
    expect(errors).toEqual([]);
  });
});

test('um script embutido que não é nosso não executa', async () => {
  await withResumePage(async (page) => {
    const isExecuted = await page.evaluate(() => {
      const script = document.createElement('script');
      script.textContent = 'document.body.dataset.injected = "true"';
      document.body.append(script);
      return 'injected' in document.body.dataset;
    });
    expect(isExecuted).toBe(false);
  });
});

test('a página não pode ser aberta dentro de outro site', async () => {
  const response = await fetch(inject('resumeUrl'));
  expect(response.headers.get('content-security-policy')).toContain("frame-ancestors 'none'");
});
