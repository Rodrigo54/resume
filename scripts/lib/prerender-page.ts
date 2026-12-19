import { createServer, type Plugin, type ViteDevServer } from 'vite';

const PLACEHOLDER = '<!--resume-->';
const RENDER_MODULE = '/src/render-page.tsx';

interface RenderModule {
  renderPage: () => string;
}

async function renderWithServer(server: ViteDevServer): Promise<string> {
  const { renderPage } = (await server.ssrLoadModule(RENDER_MODULE)) as RenderModule;
  return renderPage();
}

// No build não há servidor: um temporário, sem porta, só para o Vite carregar os componentes (ícones, aliases, JSX)
async function renderWithTemporaryServer(root: string): Promise<string> {
  const server = await createServer({
    root,
    appType: 'custom',
    logLevel: 'warn',
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    return await renderWithServer(server);
  } finally {
    await server.close();
  }
}

/** Coloca no index.html o HTML do currículo já pronto, no build e a cada carregamento no servidor de desenvolvimento. */
export function prerenderPage(): Plugin {
  let root: string;
  let devServer: ViteDevServer | undefined;

  return {
    name: 'prerender-page',
    configResolved(config) {
      root = config.root;
    },
    configureServer(server) {
      devServer = server;
    },
    // Os componentes só existem fora do navegador: sem isto, salvar um deles não atualizaria a página aberta
    hotUpdate({ modules, server }) {
      if (this.environment.name === 'ssr' && modules.length > 0) {
        server.environments.client.hot.send({ type: 'full-reload' });
      }
    },
    async transformIndexHtml(html) {
      if (!html.includes(PLACEHOLDER)) {
        throw new Error(`O index.html não tem o marcador ${PLACEHOLDER}.`);
      }
      const page = devServer ? await renderWithServer(devServer) : await renderWithTemporaryServer(root);
      return html.replace(PLACEHOLDER, () => page);
    },
  };
}
