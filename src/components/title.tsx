import type { FunctionComponent } from 'preact';

// Só margem inferior pequena: o espaço acima vem do gap da coluna, maior, e o título fica preso ao seu conteúdo
const Title: FunctionComponent = ({ children }) => (
  <h2 className="[font-family:var(--font-title)] text-accent break-words tracking-[0.01rem] leading-tight font-bold text-[1.3rem] mb-item">
    {children}
  </h2>
);

export default Title;
