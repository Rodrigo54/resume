import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Contact from '@components/contact';
import { address, email, phone } from '../database.json';

describe('Contact', () => {
  test('exibe o endereço completo', () => {
    const { container } = render(<Contact />);
    const text = container.querySelector('address')!.textContent;
    for (const part of Object.values(address)) {
      expect(text).toContain(part);
    }
  });

  test('telefone e e-mail são links clicáveis', () => {
    render(<Contact />);
    expect(screen.getByText(phone).getAttribute('href')).toBe(`tel:${phone}`);
    expect(screen.getByText(email).getAttribute('href')).toBe(`mailto:${email}`);
  });
});
