import React from 'react';
import OpenInNew from '~icons/ic/round-open-in-new';

interface ExternalLinkProps {
  href: string;
}

// Em repouso parece texto comum; no hover/foco revela que é link. O ícone ocupa espaço sempre (só a opacidade muda)
// para o texto não deslocar quando ele aparece
const ExternalLink: React.FC<React.PropsWithChildren<ExternalLinkProps>> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group text-inherit no-underline decoration-dashed underline-offset-2 hover:text-[var(--color1)] hover:underline focus-visible:text-[var(--color1)] focus-visible:underline"
  >
    {children}
    <OpenInNew
      aria-hidden="true"
      width="0.9em"
      height="0.9em"
      className="ml-tight opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 print:hidden"
    />
  </a>
);

export default ExternalLink;
