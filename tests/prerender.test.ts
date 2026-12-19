import { expect, inject, test } from 'vitest';
import { openResumePage, PRINT_PAGE_OPTIONS, type ResumePage } from '../scripts/lib/resume-page.ts';

const CURRENT_JOB_DURATION = '[data-current-job-start]';
const FUTURE_YEARS = 10;

async function withResumePage(run: (resumePage: ResumePage) => Promise<void>): Promise<void> {
  const resumePage = await openResumePage(inject('resumeUrl'), PRINT_PAGE_OPTIONS);
  try {
    await run(resumePage);
  } finally {
    await resumePage.close();
  }
}

test('o HTML publicado já traz todo o texto do currículo, sem depender de JS', async () => {
  const html = await (await fetch(inject('resumeUrl'))).text();
  await withResumePage(async ({ page }) => {
    const { staticText, renderedText } = await page.evaluate(
      ({ source, selector }) => {
        const readText = (root: Document) => {
          const main = root.querySelector('main')!.cloneNode(true) as HTMLElement;
          // Único texto que o navegador refaz
          main.querySelector(selector)!.remove();
          return main.textContent;
        };
        const staticPage = new DOMParser().parseFromString(source, 'text/html');
        return { staticText: readText(staticPage), renderedText: readText(document) };
      },
      { source: html, selector: CURRENT_JOB_DURATION },
    );
    expect(staticText).toContain('Experiências Profissionais');
    expect(staticText).toBe(renderedText);
  });
});

test('a duração do emprego atual acompanha a data de hoje, não a do build', async () => {
  await withResumePage(async ({ page }) => {
    const duration = page.locator(CURRENT_JOB_DURATION);
    const start = await duration.getAttribute('data-current-job-start');
    const future = new Date(`${start}T12:00:00`);
    future.setFullYear(future.getFullYear() + FUTURE_YEARS);
    await page.clock.setFixedTime(future);
    await page.reload();
    expect(await duration.innerText()).toBe(`cerca de ${FUTURE_YEARS} anos`);
  });
});

test('o botão de imprimir funciona na página publicada', async () => {
  await withResumePage(async ({ page }) => {
    await page.evaluate(() => {
      window.print = () => document.body.setAttribute('data-printed', '');
    });
    await page.getByRole('button', { name: 'Imprimir currículo' }).click();
    expect(await page.locator('body[data-printed]').count()).toBe(1);
  });
});
