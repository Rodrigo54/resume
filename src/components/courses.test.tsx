import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Courses from '@components/courses';
import { courses } from '../database.json';

describe('Courses', () => {
  test('lista todos os cursos, do ano mais recente para o mais antigo', () => {
    render(<Courses />);
    const years = screen.getAllByRole('link').map((link) => link.querySelector('time')!.textContent!);
    expect(years).toHaveLength(courses.length);
    expect(years).toEqual(years.toSorted().reverse());
  });

  test('cada curso abre o link em nova aba, com carga horária e modalidade', () => {
    render(<Courses />);
    const [course] = courses.filter((item) => item.online);
    const link = screen.getByTitle(course.name);
    expect(link.getAttribute('href')).toBe(course.link);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.textContent).toContain('Horas/Aulas');
    expect(link.textContent).toContain('(Online)');
  });
});
