import { render, screen, within } from '@testing-library/react';
import { addYears, parse } from 'date-fns';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ProfessionalExperience from '@components/professional-experience';
import { jobs } from '../database.json';

const DISPLAYED_JOBS = 3;
const YEARS_IN_CURRENT_JOB = 5;

function getJobSections(): HTMLElement[] {
  return screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.closest('section')!);
}

describe('ProfessionalExperience', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test('exibe só as experiências mais recentes, da mais nova para a mais antiga', () => {
    render(<ProfessionalExperience />);
    const expectedLocales = jobs
      .map((job) => job.duration.init)
      .sort()
      .reverse()
      .slice(0, DISPLAYED_JOBS)
      .map((init) => jobs.find((job) => job.duration.init === init)!.locale.trim());
    const displayedLocales = getJobSections().map((section) => section.querySelector('h3')!.textContent!.trim());
    expect(displayedLocales).toEqual(expectedLocales);
  });

  test('informa quantas experiências ficaram de fora', () => {
    render(<ProfessionalExperience />);
    expect(screen.getByText(`E mais outras ${jobs.length - DISPLAYED_JOBS} experiências profissionais.`)).toBeTruthy();
  });

  test('calcula a duração do emprego atual até a data de hoje', () => {
    const currentJob = jobs.find((job) => !job.duration.end)!;
    const startDate = parse(currentJob.duration.init, 'yyyy-MM-dd', new Date());
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(addYears(startDate, YEARS_IN_CURRENT_JOB));

    render(<ProfessionalExperience />);
    const section = screen.getByText(currentJob.locale.trim()).closest('section')!;
    expect(within(section).getByText('Até o momento')).toBeTruthy();
    expect(within(section).getByText(`cerca de ${YEARS_IN_CURRENT_JOB} anos`)).toBeTruthy();
  });
});
