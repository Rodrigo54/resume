# Resume

[![Netlify Status](https://api.netlify.com/api/v1/badges/8a199d33-0c88-430c-8ece-6ab5ab11ee07/deploy-status)](https://app.netlify.com/projects/rodrigo-resume/deploys)
[![CI](https://github.com/Rodrigo54/resume/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rodrigo54/resume/actions/workflows/ci.yml?query=branch%3Amain)

Uma pagina web com meu currículo em formato de site.

Um bom currículo não é aquele que tem mais informações, mas sim aquele que tem as informações certas.

![ScreenShot](https://raw.githubusercontent.com/Rodrigo54/resume/main/snapshot.png)

## 🛠️ Construído com

- [Preact](https://preactjs.com/) - Alternativa leve ao React, com a mesma forma de escrever componentes. Eles viram HTML no
  build, e só a barra de botões roda no navegador

- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitário para estilizar os componentes

- [Vite](https://vite.dev/) - Bundler e servidor de desenvolvimento

- [Vitest](https://vitest.dev/) e [Testing Library](https://testing-library.com/) - Testes unitários dos componentes e utils

- [Playwright](https://playwright.dev/) - Controla o Chrome instalado para gerar o snapshot, o PDF e o teste de página A4

## 💻 Comandos

| Comando | O que faz |
| --- | --- |
| `bun run dev` | Sobe o servidor de desenvolvimento |
| `bun run build` | Verifica os tipos e gera o build de produção em `dist/` |
| `bun run test` | Roda os testes unitários e o teste que garante que o currículo cabe em uma página A4 |
| `bun run snapshot` | Gera o build e atualiza o `snapshot.png` (1440 px, DPR 2, tema claro) |
| `bun run pdf` | Gera o build e salva o currículo em `resume.pdf` (A4, pelo print-to-pdf do Chrome) |

`test`, `snapshot` e `pdf` usam o Google Chrome instalado na máquina.

O CI (GitHub Actions) roda os testes e publica no Netlify: a `main` em <https://resume.rodrigoalves.dev> e a `develop` em <https://develop--rodrigo-resume.netlify.app>.

## S.T.A.R. nas descrições

As descrições das experiências em `src/database.json` seguem o S.T.A.R. (Situation, Task, Action, Results), em
até 5 linhas na página impressa. Cada elemento é marcado no próprio texto com uma tag; a página remove as tags e
mostra o texto corrido:

```json
"description": "<results>Reduzi os incidentes do marketplace</results>, <action>otimizando suas integrações em Next.js</action>. <task>Cuidava da manutenção</task> <situation>do e-commerce</situation>."
```

1. `<results>` (Resultados): o impacto concreto do trabalho, com números sempre que possível. Vem **primeiro**:
   é o que o recrutador procura na leitura rápida (como na fórmula XYZ: "conquistei X, medido por Y, fazendo Z").

2. `<situation>` (Situação): o contexto, como o produto, a empresa ou o problema.

3. `<task>` (Tarefa): a sua responsabilidade naquela situação.

4. `<action>` (Ação): o que você fez, com as tecnologias usadas.

O texto entre as tags é livre para costurar as frases com naturalidade. O teste `src/database.test.ts` exige as
4 tags em toda experiência, cada uma uma vez, sem aninhar e com `<results>` primeiro.

O *Take away* (lições aprendidas) do S.T.A.R.T. fica fora do currículo: ele ocupa espaço sem mostrar impacto para
quem lê, mas continua valendo para responder às perguntas de entrevista ("o que você aprendeu com isso?"), que é
onde o método STAR nasceu.
