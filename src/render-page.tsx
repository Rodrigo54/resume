import { renderToString } from 'preact-render-to-string';
import Paper from '@components/paper';

// Chamada pelo plugin prerenderPage (scripts/lib/prerender-page.ts), fora do navegador
export function renderPage(): string {
  return renderToString(<Paper />);
}
