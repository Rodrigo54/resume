import { render, screen } from '@testing-library/preact';
import { describe, expect, test } from 'vitest';
import MoreOnLinkedin from '@components/more-on-linkedin';
import { courses, jobs, links } from '../database.json';
import { DISPLAYED_COURSES, DISPLAYED_JOBS } from '@utils/resume-limits';

describe('MoreOnLinkedin', () => {
  test('informa quantas experiências e cursos ficaram de fora da página', () => {
    const { container } = render(<MoreOnLinkedin />);
    expect(container.textContent).toBe(
      `E mais ${jobs.length - DISPLAYED_JOBS} experiências e ${courses.length - DISPLAYED_COURSES} cursos no LinkedIn`,
    );
  });

  test('só a palavra LinkedIn é link, para o perfil em nova aba', () => {
    render(<MoreOnLinkedin />);
    const link = screen.getByRole('link');
    expect(link.textContent).toBe('LinkedIn');
    expect(link.getAttribute('href')).toBe(links.find((url) => url.includes('linkedin.com')));
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
