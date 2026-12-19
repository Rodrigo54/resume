import { render, screen } from '@testing-library/preact';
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

  test('exibe nome, nível e instituição de cada formação, sem a descrição', () => {
    render(<AcademicFormation />);
    for (const item of formation) {
      expect(screen.getByText(item.name)).toBeTruthy();
      expect(screen.getByText(item.level)).toBeTruthy();
      expect(screen.getByText(item.locale, { exact: false })).toBeTruthy();
      expect(screen.queryByText(item.description)).toBeNull();
    }
  });
});
