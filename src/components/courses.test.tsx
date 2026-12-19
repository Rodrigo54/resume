import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import Courses from '@components/courses';
import { courses } from '../database.json';
import { DISPLAYED_COURSES } from '@utils/resume-limits';

describe('Courses', () => {
  test('lista só os cursos mais recentes, do ano mais recente para o mais antigo', () => {
    render(<Courses />);
    const years = screen.getAllByRole('listitem').map((item) => item.querySelector('time')!.textContent!);
    const expectedYears = courses.map((course) => course.year).sort().reverse().slice(0, DISPLAYED_COURSES);
    expect(years).toEqual(expectedYears);
  });

  test('cada curso abre o link em nova aba, com carga horária e modalidade', () => {
    render(<Courses />);
    const [course] = courses.toSorted((a, b) => b.year.localeCompare(a.year)).filter((item) => item.online);
    const link = screen.getByTitle(course.name);
    expect(link.getAttribute('href')).toBe(course.link);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.textContent).toContain('Horas/Aulas');
    expect(link.textContent).toContain('(Online)');
  });
});
