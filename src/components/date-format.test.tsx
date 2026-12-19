import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import DateFormat from '@components/date-format';

describe('DateFormat', () => {
  test('exibe mês por extenso e ano, com a inicial maiúscula', () => {
    render(<DateFormat date="2024-03-01" />);
    const time = screen.getByText('Março de 2024');
    expect(time.tagName).toBe('TIME');
    expect(time.getAttribute('dateTime')).toBe('2024-03-01');
  });

  test('sem data exibe "Até o momento"', () => {
    render(<DateFormat />);
    expect(screen.getByText('Até o momento')).toBeTruthy();
  });
});
