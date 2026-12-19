import type { FunctionComponent } from 'preact';

// Alinhado à esquerda: o texto justificado em coluna estreita abre "rios" entre as palavras (WCAG 1.4.8).
// ml-tight centraliza a borda sob os ícones de 12px das linhas de meta, e pl-stack alinha o texto com o delas
const Blockquote: FunctionComponent = ({ children }) => (
  <blockquote className="border-l-[0.3rem] border-l-accent-line border-solid ml-tight pl-stack mt-item [font-family:var(--font-body)] leading-body font-normal text-base italic text-left whitespace-normal hyphens-auto">
    {children}
  </blockquote>
);

export default Blockquote;
