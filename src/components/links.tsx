import { links } from "../database.json";
import Title from "@components/title";
import ExternalLink from "@components/external-link";

// Exibe a URL sem protocolo e sem barra final: mais curta, cabe em uma linha na coluna lateral
function formatLinkLabel(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const Links: React.FC = () => {
  return (
    <section className="flex flex-col items-start">
      <Title>Links</Title>
      <div className="flex flex-col items-start gap-tight">
        {links.map((link) => (
          <p
            key={link}
            className="[font-family:var(--font-body)] text-base font-normal leading-tight [overflow-wrap:anywhere]"
          >
            <ExternalLink href={link}>{formatLinkLabel(link)}</ExternalLink>
          </p>
        ))}
      </div>
    </section>
  );
};

export default Links;
