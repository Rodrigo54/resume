import { expect, inject, test } from 'vitest';
import { openResumePage, PRINT_PAGE_OPTIONS } from '../scripts/lib/resume-page.ts';

// O ícone fica invisível em repouso: sozinho em uma linha, ele aparece como um espaço vazio depois do texto
async function findLinksWithDetachedIcon(): Promise<string[]> {
  const resumePage = await openResumePage(inject('resumeUrl'), PRINT_PAGE_OPTIONS);
  try {
    return await resumePage.page.evaluate(() =>
      [...document.querySelectorAll('main a svg')]
        .filter((icon) => {
          const label = document.createRange();
          label.selectNodeContents(icon.closest('h3, a')!.firstChild!);
          return icon.getBoundingClientRect().top >= label.getBoundingClientRect().bottom;
        })
        .map((icon) => icon.closest('a')!.textContent!),
    );
  } finally {
    await resumePage.close();
  }
}

test('o ícone de link externo fica na mesma linha do fim do texto', async () => {
  expect(await findLinksWithDetachedIcon()).toEqual([]);
});
