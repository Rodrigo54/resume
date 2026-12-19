import { openResumePage, startResumeServer, type PageOptions } from './resume-page.ts';
import type { Page } from 'playwright';

// Sobe o build, abre a página, executa a ação e encerra browser e servidor mesmo com erro
export async function runOnResumePage(options: PageOptions, action: (page: Page) => Promise<void>): Promise<void> {
  const server = await startResumeServer();
  try {
    const resumePage = await openResumePage(server.url, options);
    try {
      await action(resumePage.page);
    } finally {
      await resumePage.close();
    }
  } finally {
    await server.close();
  }
}
