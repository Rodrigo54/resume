import { hydrate } from 'preact';
// Fontes servidas pelo próprio build: o layout (e a quebra de página do PDF) não depende de rede
// Só os pesos usados: um peso pedido sem arquivo é trocado pelo vizinho (ou sintetizado, no itálico)
import '@fontsource/noto-sans/400.css';
import '@fontsource/noto-sans/400-italic.css';
import '@fontsource/noto-sans/700.css';
import '@fontsource/roboto-slab/500.css';
import '@fontsource/roboto-slab/700.css';
import Toolbar from '@components/toolbar';
import { syncColorSchemeAcrossTabs } from '@utils/color-scheme';
import { updateCurrentJobDurations } from '@utils/job-duration';

// A página já chega pronta no HTML: aqui só se ligam os botões e se atualiza o que depende da data de hoje
hydrate(<Toolbar />, document.getElementById('toolbar')!);
syncColorSchemeAcrossTabs();
updateCurrentJobDurations();
