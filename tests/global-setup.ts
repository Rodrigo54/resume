import type { TestProject } from 'vitest/node';
import { startResumeServer } from '../scripts/lib/resume-page.ts';

declare module 'vitest' {
  export interface ProvidedContext {
    resumeUrl: string;
  }
}

export default async function setup(project: TestProject): Promise<() => Promise<void>> {
  const server = await startResumeServer();
  project.provide('resumeUrl', server.url);
  return server.close;
}
