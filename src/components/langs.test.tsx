import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Languages from '@components/langs';
import { languages } from '../database.json';

describe('Languages', () => {
  test('lista todos os idiomas', () => {
    render(<Languages />);
    for (const language of languages) {
      expect(screen.getByText(language)).toBeTruthy();
    }
  });
});
