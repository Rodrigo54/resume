import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import Skills from '@components/skills';
import { skills } from '../database.json';

describe('Skills', () => {
  test('exibe cada grupo com a inicial maiúscula e as habilidades separadas por vírgula', () => {
    render(<Skills />);
    for (const [group, list] of Object.entries(skills)) {
      const label = screen.getByText(`${group[0].toUpperCase()}${group.slice(1)}:`);
      expect(label.nextElementSibling!.textContent).toBe(list.join(', '));
    }
  });
});
