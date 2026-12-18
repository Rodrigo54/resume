import { resolve } from 'node:path';
import { PROJECT_ROOT } from './lib/resume-page.ts';
import { runOnResumePage } from './lib/run-on-resume-page.ts';

// 1440 px com DPR 2: mesmo formato do snapshot.png usado no README
const SNAPSHOT_OPTIONS = { width: 1440, height: 900, deviceScaleFactor: 2 };
const SNAPSHOT_PATH = resolve(PROJECT_ROOT, 'snapshot.png');

await runOnResumePage(SNAPSHOT_OPTIONS, async (page) => {
  await page.screenshot({ path: SNAPSHOT_PATH, fullPage: true });
});
console.log(`Snapshot salvo em ${SNAPSHOT_PATH}`);
