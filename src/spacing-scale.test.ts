import { describe, expect, test } from 'vitest';

// Código-fonte cru de todos os componentes, lido pelo próprio Vite (sem depender dos tipos do Node no app)
const COMPONENT_SOURCES = import.meta.glob<string>('./**/*.tsx', { query: '?raw', import: 'default', eager: true });
// Utilitários de espaçamento (padding, margin, gap, space) com valor arbitrário, ex.: `gap-[5px]`, `-mt-[2rem]`
const ARBITRARY_SPACING_PATTERN = /(?<![\w-])-?(?:p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|space-[xy])-\[[^\]]+\]/g;

function findArbitrarySpacing([file, source]: [string, string]): string[] {
  const matches = source.match(ARBITRARY_SPACING_PATTERN) ?? [];
  return matches.map((match) => `${file}: ${match}`);
}

describe('escala de espaçamento', () => {
  test('o padrão reconhece espaçamento arbitrário e ignora os tokens', () => {
    expect('gap-[5px] hover:px-[1rem] -mt-[2px]'.match(ARBITRARY_SPACING_PATTERN)).toEqual([
      'gap-[5px]',
      'px-[1rem]',
      '-mt-[2px]',
    ]);
    expect('gap-item p-page w-[40px] [font-family:var(--x)]'.match(ARBITRARY_SPACING_PATTERN)).toBeNull();
  });

  test('os componentes usam só os tokens da escala, sem espaçamento arbitrário', () => {
    expect(Object.keys(COMPONENT_SOURCES).length).toBeGreaterThan(0);
    const violations = Object.entries(COMPONENT_SOURCES).flatMap(findArbitrarySpacing);
    expect(violations).toEqual([]);
  });
});
