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

  test('na versão curta, exibe mês e ano em números e "Atualmente" sem data', () => {
    render(<><DateFormat date="2024-03-01" variant="short" /><DateFormat variant="short" /></>);
    expect(screen.getByText('03/2024').getAttribute('dateTime')).toBe('2024-03-01');
    expect(screen.getByText('Atualmente')).toBeTruthy();
  });

  test('sem data exibe "Até o momento"', () => {
    render(<DateFormat />);
    expect(screen.getByText('Até o momento')).toBeTruthy();
  });
});
