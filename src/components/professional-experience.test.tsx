import { render, screen, within } from '@testing-library/preact';
import { addYears, parse } from 'date-fns';
import { afterEach, describe, expect, test, vi } from 'vitest';
import ProfessionalExperience from '@components/professional-experience';
import { jobs } from '../database.json';
import { DISPLAYED_JOBS } from '@utils/resume-limits';
import { parseStarDescription } from '@utils/star-description';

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

  test('exibe a descrição como texto corrido, sem as tags S.T.A.R.', () => {
    render(<ProfessionalExperience />);
    const [job] = jobs.toSorted((a, b) => b.duration.init.localeCompare(a.duration.init));
    const description = screen.getByText(parseStarDescription(job.description));
    expect(description.textContent).not.toMatch(/<\/?\w+>/);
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
