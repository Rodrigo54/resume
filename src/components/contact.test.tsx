import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import Contact from '@components/contact';
import { address, email, phone } from '../database.json';

describe('Contact', () => {
  test('exibe só cidade, estado e país, sem o endereço residencial', () => {
    const { container } = render(<Contact />);
    expect(container.querySelector('address')!.textContent).toBe(
      `${address.city} - ${address.state}, ${address.country}`,
    );
  });

  test('telefone e e-mail são links clicáveis', () => {
    render(<Contact />);
    expect(screen.getByText(phone).getAttribute('href')).toBe(`tel:${phone}`);
    expect(screen.getByText(email).getAttribute('href')).toBe(`mailto:${email}`);
  });
});
