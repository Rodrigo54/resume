import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Plugin } from 'vite';

// Arquivo que o Netlify lê na pasta publicada: https://docs.netlify.com/manage/routing/headers/
const HEADERS_FILE = '_headers';
const INLINE_SCRIPT_PATTERN = /<script>([\s\S]*?)<\/script>/g;

// O navegador calcula o hash depois de normalizar as quebras de linha, então um arquivo com CRLF precisa do mesmo
function hashInlineScripts(html: string): string[] {
  return [...html.replaceAll('\r\n', '\n').matchAll(INLINE_SCRIPT_PATTERN)].map(([, script]) => {
    const hash = createHash('sha256').update(script).digest('base64');
    return `'sha256-${hash}'`;
  });
}

function createContentSecurityPolicy(html: string): string {
  return [
    "default-src 'none'",
    ['script-src', "'self'", ...hashInlineScripts(html)].join(' '),
    "style-src 'self'",
    // Os ícones trazem atributos style no próprio HTML
    "style-src-attr 'unsafe-inline'",
    "img-src 'self'",
    "font-src 'self'",
    // A página não busca nada; é para o Lighthouse, que lê o robots.txt de dentro dela
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; ');
}

function createHeadersFile(html: string): string {
  return [
    '/*',
    `  Content-Security-Policy: ${createContentSecurityPolicy(html)}`,
    '  Cross-Origin-Opener-Policy: same-origin',
    '  X-Content-Type-Options: nosniff',
    '',
  ].join('\n');
}

/** Publica os cabeçalhos de segurança, com o hash dos scripts embutidos no index.html que saiu do build. */
export function securityHeaders(): Plugin {
  return {
    name: 'security-headers',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const page = bundle['index.html'];
        if (page?.type !== 'asset') {
          throw new Error('O build não gerou o index.html.');
        }
        const html = typeof page.source === 'string' ? page.source : new TextDecoder().decode(page.source);
        this.emitFile({ type: 'asset', fileName: HEADERS_FILE, source: createHeadersFile(html) });
      },
    },
  };
}

/** Lê os cabeçalhos do build, para o servidor local responder como o Netlify. */
export async function readSecurityHeaders(buildDir: string): Promise<Record<string, string>> {
  const file = await readFile(join(buildDir, HEADERS_FILE), 'utf-8');
  const headers = file.split('\n').filter((line) => line.startsWith('  '));
  return Object.fromEntries(headers.map((line) => line.trim().split(/: (.*)/, 2)));
}
