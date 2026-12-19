import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import Links from '@components/links';
import { links } from '../database.json';

describe('Links', () => {
  test('cada link abre em nova aba sem expor a página de origem', () => {
    render(<Links />);
    const anchors = screen.getAllByRole('link');
    expect(screen.getAllByRole('listitem')).toHaveLength(links.length);
    expect(anchors.map((anchor) => anchor.getAttribute('href'))).toEqual(links);
    for (const anchor of anchors) {
      expect(anchor.getAttribute('target')).toBe('_blank');
      expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  test('exibe a URL sem protocolo e sem barra final', () => {
    render(<Links />);
    const labels = screen.getAllByRole('link').map((anchor) => anchor.textContent);
    expect(labels).toContain('rodrigoalves.dev');
    expect(labels.every((label) => !label!.startsWith('http') && !label!.endsWith('/'))).toBe(true);
  });
});
