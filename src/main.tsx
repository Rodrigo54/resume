import React from 'react'
import ReactDOM from 'react-dom/client'
import ReactApp from './app';
// Fontes servidas pelo próprio build: o layout (e a quebra de página do PDF) não depende de rede
import '@fontsource/noto-sans/300.css';
import '@fontsource/noto-sans/300-italic.css';
import '@fontsource/noto-sans/400.css';
import '@fontsource/noto-sans/700.css';
import '@fontsource/roboto-slab/300.css';
import '@fontsource/roboto-slab/500.css';
import '@fontsource/roboto-slab/700.css';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root')!)

root.render(
  <React.StrictMode>
    <ReactApp />
  </React.StrictMode>
)
