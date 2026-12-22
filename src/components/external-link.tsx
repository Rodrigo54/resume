import type { FunctionComponent } from 'preact';
import ExternalLinkIcon from '@components/external-link-icon';

interface ExternalLinkProps {
  href: string;
}

// Em repouso parece texto comum; no hover/foco revela que é link
const ExternalLink: FunctionComponent<ExternalLinkProps> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group text-inherit no-underline decoration-dashed underline-offset-2 hover:text-accent hover:underline focus-visible:text-accent focus-visible:underline"
  >
    {children}
    <ExternalLinkIcon />
  </a>
);

export default ExternalLink;
