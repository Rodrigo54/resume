import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import Languages from '@components/langs';
import { languages } from '../database.json';

describe('Languages', () => {
  test('lista todos os idiomas', () => {
    render(<Languages />);
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(languages);
  });
});
