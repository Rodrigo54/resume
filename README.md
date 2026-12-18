# Resume

[![Netlify Status](https://api.netlify.com/api/v1/badges/8a199d33-0c88-430c-8ece-6ab5ab11ee07/deploy-status)](https://app.netlify.com/projects/rodrigo-resume/deploys)
[![CI](https://github.com/Rodrigo54/resume/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rodrigo54/resume/actions/workflows/ci.yml?query=branch%3Amain)

Uma pagina web com meu currículo em formato de site.

Um bom currículo não é aquele que tem mais informações, mas sim aquele que tem as informações certas.

![ScreenShot](https://raw.githubusercontent.com/Rodrigo54/resume/main/snapshot.png)

## 🛠️ Construído com

- [React](https://react.dev/) - Biblioteca JavaScript para criar interfaces de usuário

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

## S.T.A.R.T

A técnica S.T.A.R.T. é uma abordagem para a elaboração de descrições detalhadas de experiências ou projetos específicos em um contexto profissional. Essa técnica é frequentemente utilizada em entrevistas de emprego, avaliações de desempenho ou em situações em que é necessário fornecer exemplos concretos de realizações passadas.

A estrutura S.T.A.R.T. é composta pelos seguintes elementos:

1. (S)ituation (Situação): Nesta parte, você contextualiza o projeto ou experiência em que esteve envolvido. Forneça informações relevantes, como o número de desenvolvedores envolvidos, o porte do projeto e a indústria em que o projeto estava inserido.

2. (T)ask (Tarefa): Descreva os desafios específicos que você enfrentou durante o projeto. Identifique claramente quais tarefas foram atribuídas a você ou à equipe.

3. (A)ction (Ação): Explique as ações que você tomou para solucionar os desafios mencionados na etapa anterior. Detalhe as estratégias, métodos e tecnologias utilizadas para resolver os problemas.

4. (R)esults (Resultados): Forneça informações sobre os resultados da sua ação. Use dados quantitativos sempre que possível para mostrar o impacto concreto das suas ações no projeto ou na empresa.

5. (T)ake away (Lições aprendidas): Finalize descrevendo o principal aprendizado que você obteve com essa experiência. Isso demonstra a capacidade de reflexão sobre as próprias ações e o desenvolvimento contínuo de habilidades.

Ao seguir a estrutura S.T.A.R.T., você pode comunicar de forma clara e concisa suas realizações e contribuições profissionais, permitindo que os entrevistadores ou avaliadores entendam melhor seu desempenho e potencial. É uma técnica eficaz para fornecer exemplos concretos e relevantes do seu trabalho anterior.
