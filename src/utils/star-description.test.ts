import { describe, expect, test } from 'vitest';
import { parseStarDescription } from './star-description';

const VALID_DESCRIPTION =
  '<results>Reduzi os incidentes</results>, <action>otimizando as integrações</action>. ' +
  '<task>Cuidava da manutenção</task> <situation>do e-commerce</situation>.';

describe('parseStarDescription', () => {
  test('remove as tags e devolve o texto corrido', () => {
    expect(parseStarDescription(VALID_DESCRIPTION)).toBe(
      'Reduzi os incidentes, otimizando as integrações. Cuidava da manutenção do e-commerce.',
    );
  });

  test.each([
    ['falta uma tag', '<results>a</results> <situation>b</situation> <task>c</task>', 'sem as tags action'],
    ['a primeira tag não é results', '<situation>b</situation> <results>a</results> <task>c</task> <action>d</action>', 'começar pela tag <results>'],
    ['uma tag se repete', '<results>a</results> <results>b</results>', 'repetida'],
    ['uma tag é desconhecida', '<results>a</results> <takeaway>b</takeaway>', 'desconhecida <takeaway>'],
    ['uma tag está aninhada', '<results>a <action>b</action></results>', 'aninhada'],
    ['uma tag fecha fora de ordem', '<results>a</action>', 'aninhada'],
    ['uma tag não fecha', '<results>a', 'sem fechamento'],
  ])('lança erro quando %s', (_, description, message) => {
    expect(() => parseStarDescription(description)).toThrow(message);
  });
});
