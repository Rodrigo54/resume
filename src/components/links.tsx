import type { FunctionComponent } from 'preact';
import { links } from "../database.json";
import Title from "@components/title";
import ExternalLink from "@components/external-link";

// Exibe a URL sem protocolo e sem barra final: mais curta, cabe em uma linha na coluna lateral
function formatLinkLabel(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const Links: FunctionComponent = () => {
  return (
    <section className="flex flex-col items-start">
      <Title>Links</Title>
      <ul role="list" className="flex flex-col items-start gap-tight">
        {links.map((link) => (
          <li
            key={link}
            className="[font-family:var(--font-body)] text-base font-normal leading-tight [overflow-wrap:anywhere]"
          >
            <ExternalLink href={link}>{formatLinkLabel(link)}</ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Links;
