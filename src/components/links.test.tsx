import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Links from '@components/links';
import { links } from '../database.json';

describe('Links', () => {
  test('cada link abre em nova aba sem expor a página de origem', () => {
    render(<Links />);
    const anchors = screen.getAllByRole('link');
    expect(anchors.map((anchor) => anchor.getAttribute('href'))).toEqual(links);
    for (const anchor of anchors) {
      expect(anchor.getAttribute('target')).toBe('_blank');
      expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });
});
