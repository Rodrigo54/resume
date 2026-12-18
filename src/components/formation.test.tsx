import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import AcademicFormation from '@components/formation';
import { formation } from '../database.json';

describe('AcademicFormation', () => {
  test('lista as formações da mais recente para a mais antiga', () => {
    render(<AcademicFormation />);
    const startDates = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.closest('section')!.querySelector('time')!.getAttribute('dateTime')!);
    expect(startDates).toHaveLength(formation.length);
    expect(startDates).toEqual(startDates.toSorted().reverse());
  });

  test('exibe nome, nível, instituição e descrição de cada formação', () => {
    render(<AcademicFormation />);
    for (const item of formation) {
      expect(screen.getByText(item.name)).toBeTruthy();
      expect(screen.getByText(item.level)).toBeTruthy();
      expect(screen.getByText(item.description)).toBeTruthy();
    }
  });
});
