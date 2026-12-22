import type { FunctionComponent } from 'preact';
import OpenInNew from '~icons/ic/round-open-in-new';

// Aparece no hover/foco do link, que precisa ter a classe group. O span tem largura zero e o ícone vaza dele: assim não
// desloca o texto ao aparecer nem quebra sozinho para outra linha quando o texto ocupa a coluna inteira
const ExternalLinkIcon: FunctionComponent = () => (
  <span
    aria-hidden="true"
    className="inline-block w-[0px] whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 print:hidden"
  >
    <OpenInNew width="0.9em" height="0.9em" className="ml-tight" />
  </span>
);

export default ExternalLinkIcon;
