import React from 'react'
import ReactDOM from 'react-dom/client'
import ReactApp from './app';
import { syncColorSchemeAcrossTabs } from '@utils/color-scheme';
// Fontes servidas pelo próprio build: o layout (e a quebra de página do PDF) não depende de rede
// Só os pesos usados: um peso pedido sem arquivo é trocado pelo vizinho (ou sintetizado, no itálico)
import '@fontsource/noto-sans/400.css';
import '@fontsource/noto-sans/400-italic.css';
import '@fontsource/noto-sans/700.css';
import '@fontsource/roboto-slab/500.css';
import '@fontsource/roboto-slab/700.css';
import './index.css';

syncColorSchemeAcrossTabs();

const root = ReactDOM.createRoot(document.getElementById('root')!)

root.render(
  <React.StrictMode>
    <ReactApp />
  </React.StrictMode>
)
