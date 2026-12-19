import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import HeaderResume from '@components/header';
import { fullName, resume } from '../database.json';

describe('HeaderResume', () => {
  test('exibe nome completo como título principal, resumo e avatar', () => {
    render(<HeaderResume />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(fullName);
    expect(screen.getByText(resume)).toBeTruthy();
    expect(screen.getByAltText(`Foto de ${fullName}`)).toBeTruthy();
  });
});
