import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import Icons from 'unplugin-icons/vite';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { prerenderPage } from './scripts/lib/prerender-page.ts';
import { securityHeaders } from './scripts/lib/security-headers.ts';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    prerenderPage(),
    securityHeaders(),
    tailwindcss(),
    // Mesmo estilo base que o styled-icons aplicava, para os ícones não mudarem de alinhamento
    Icons({ compiler: 'jsx', jsx: 'preact', defaultStyle: 'display:inline-block;vertical-align:middle;overflow:hidden' }),
    {
      name: 'serve-database-json',
      configureServer(server) {
        server.middlewares.use('/database.json', (_req, res) => {
          const file = readFileSync(resolve(__dirname, 'src/database.json'), 'utf-8');
          res.setHeader('Content-Type', 'application/json');
          res.end(file);
        });
      },
      generateBundle() {
        const content = readFileSync(resolve(__dirname, 'src/database.json'), 'utf-8');
        this.emitFile({ type: 'asset', fileName: 'database.json', source: content });
      },
    },
  ],
  // Repete o tsconfig.json porque os ícones são módulos virtuais, que não passam por ele
  oxc: {
    jsx: { runtime: 'automatic', importSource: 'preact' },
  },
  build: {
    // Fontes pequenas embutidas no CSS como data: seriam bloqueadas pela CSP e baixadas mesmo sem uso
    assetsInlineLimit: 0,
  },
  resolve: {
    tsconfigPaths: true,
  },
})
