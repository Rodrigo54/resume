import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { formatJobDuration, updateCurrentJobDurations } from '@utils/job-duration';

beforeEach(() => {
  vi.useFakeTimers({ now: new Date(2026, 0, 1) });
});

afterEach(() => {
  vi.useRealTimers();
});

describe('formatJobDuration', () => {
  test('com data de fim, a duração é fixa', () => {
    expect(formatJobDuration('2020-01-01', '2022-01-01')).toBe('cerca de 2 anos');
  });

  test('sem data de fim, conta até hoje', () => {
    expect(formatJobDuration('2023-01-01')).toBe('cerca de 3 anos');
  });
});

test('updateCurrentJobDurations refaz só a duração do emprego atual', () => {
  document.body.innerHTML = '<i data-current-job-start="2023-01-01">do build</i><b>2 anos</b>';
  updateCurrentJobDurations();
  expect(document.querySelector('i')!.textContent).toBe('cerca de 3 anos');
  expect(document.querySelector('b')!.textContent).toBe('2 anos');
});
