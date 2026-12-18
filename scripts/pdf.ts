import { resolve } from 'node:path';
import { PDF_OPTIONS, PRINT_PAGE_OPTIONS, PROJECT_ROOT } from './lib/resume-page.ts';
import { runOnResumePage } from './lib/run-on-resume-page.ts';

const PDF_PATH = resolve(PROJECT_ROOT, 'resume.pdf');

await runOnResumePage(PRINT_PAGE_OPTIONS, async (page) => {
  await page.pdf({ ...PDF_OPTIONS, path: PDF_PATH });
});
console.log(`PDF salvo em ${PDF_PATH}`);
