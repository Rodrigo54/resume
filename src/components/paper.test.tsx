import { render, screen } from '@testing-library/preact';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import Paper from '@components/paper';
import { getColorSchemeMeta } from '@utils/color-scheme';
import { stubColorSchemeEnvironment } from '@utils/color-scheme.fixture';

describe('Paper', () => {
  test('o botão de tema troca o tema da página', async () => {
    stubColorSchemeEnvironment('light');
    render(<Paper />);
    await userEvent.click(screen.getByRole('button', { name: 'Alternar tema' }));
    expect(getColorSchemeMeta().content).toBe('dark');
  });

  test('o botão de imprimir abre a impressão do navegador', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<Paper />);
    await userEvent.click(screen.getByRole('button', { name: 'Imprimir currículo' }));
    expect(print).toHaveBeenCalledOnce();
  });

  test('o link do GitHub abre o repositório em nova aba', () => {
    render(<Paper />);
    const link = screen.getByRole('link', { name: 'Ver código no GitHub' });
    expect(link.getAttribute('href')).toBe('https://github.com/Rodrigo54/resume');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
