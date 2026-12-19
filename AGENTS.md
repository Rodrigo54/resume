# AGENTS.md

## Regra principal: uma página A4 cheia

O currículo impresso deve caber **inteiro em uma página A4** e **preenchê-la**, sem espaço sobrando no fim das
colunas. Página com lacuna passa a impressão de que não há muito o que contar; página que estoura para duas
quebra o propósito de ser objetivo. Ficar no limite é o estado desejado, não um risco a corrigir.

Os dois lados são verificados em `tests/a4.test.ts` (rode com `bun run test`):

- o PDF gerado precisa ter exatamente 1 página;
- as duas colunas terminam exatamente na margem de 10mm de baixo. A sobra é repartida entre as seções (`min-height` do
  `main` e `content-evenly`/`content-between` em `src/components/paper.tsx`), com no máximo
  `MAX_EXTRA_SECTION_GAP_PX` (10px) a mais em cada espaço: acima disso, reequilibre como descrito abaixo;
- no iPhone, que usa margens próprias, nenhuma coluna pode terminar com mais de `MAX_COLUMN_SLACK_PX` (40px, cerca de
  2 linhas) vazios.

### Ao mudar conteúdo ou estilo

Qualquer mudança em `src/database.json`, nos componentes ou no CSS pode desequilibrar a página. Se o teste A4
falhar, reequilibre nesta ordem, medindo a folga de cada coluna a cada tentativa:

1. **Fonte da impressão:** `font-size` do `:root` no `@media print` de `src/index.css`. Todo o espaçamento é em
   `rem`, então escala junto. Não desça abaixo de ~10.5pt: a altura-x fica perto do tamanho crítico de leitura.
2. **Proporção das colunas:** `grid-cols-[minmax(0,…fr)_minmax(0,1fr)]` em `src/components/paper.tsx`. Ela
   transfere altura de uma coluna para a outra, sem mudar o total.
3. **Margem da página:** `padding` do `main` no `@media print`. Fica em 10mm por escolha; só mude se o usuário
   pedir.

Não resolva cortando conteúdo, afrouxando o limite de folga do teste ou mudando a entrelinha e a escala de
espaçamento: essas são decisões do usuário.

Ao terminar, confira também que nenhum texto de uma linha só passou a quebrar (nomes de instituição, URLs da
seção Links) e que o resumo do header não ganhou uma linha quase vazia.

## Escala de espaçamento

Use só os tokens do `@theme` em `src/index.css` (`tight`, `item`, `stack`, `group`, `section`, `page`), escolhidos
pelo grau de parentesco entre os elementos, não pelo eixo. O teste `src/spacing-scale.test.ts` falha com
espaçamento arbitrário (`gap-[…]`, `p-[…]`, `m-[…]`).

## Conteúdo

- As descrições das experiências seguem o S.T.A.R. com tags, `<results>` primeiro, em até 5 linhas na página
  impressa (veja o README). O teste `src/database.test.ts` valida as tags.
- O texto tem que soar natural e não pode afirmar posse de sistema ou produto ("meu sistema"): o produto é da
  empresa. Autoria vale ("o sistema que criei").
- Itens que não aparecem na página (experiências e cursos antigos, descrições da formação) continuam no JSON,
  que é mantido sincronizado com o LinkedIn.
