import { describe, expect, test } from 'vitest';
import { jobs } from './database.json';
import { parseStarDescription } from '@utils/star-description';

describe('database.json', () => {
  test.each(jobs.map((job) => [job.locale, job.description]))(
    'a descrição de "%s" segue o S.T.A.R. com o resultado primeiro',
    (_, description) => {
      expect(() => parseStarDescription(description)).not.toThrow();
    },
  );
});
