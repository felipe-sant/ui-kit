# Tamanho do chip, títulos fluidos e tokens de uso único

> Status: em-revisao
> Tipo: funcionalidade
> Tamanho: media
> Branch: feat/59-chip-e-tokens-de-titulo
> Criada em: 2026-12-17

Issue: #59

## Objetivo

O portfólio vai migrar para o kit e quer manter o visual de hoje usando só tokens do kit. Para isso, três pontos de tipografia e de tokens precisam ser alinhados:

- o texto do chip passa de 11px para 12px (0,75rem);
- os títulos `display`, `h1` e `h2` passam a variar com a largura da tela, entre um tamanho mínimo e o máximo de hoje, em vez de terem um tamanho fixo;
- três valores que o portfólio usa e o kit não tem (peso 600, espaçamento largo de letra e fundo do rodapé) são avaliados: cada um só vira token do kit se mais de um componente o usar.

Os valores marcados como PROPOSTA ainda dependem da confirmação da designer (Rika) e estão em "Dúvidas". As tarefas que mudam valores só começam depois dessa confirmação, para que a regra confirmada venha antes do teste.

O que foi visto no código hoje (evidência, não suposição):

- O arquivo de tokens traz os títulos com tamanho fixo (`display` 3,5rem, `h1` 2,5rem, `h2` 1,75rem), e cada um já tem a anotação de uso "Fluido de 40 a 56px", "Fluido de 30 a 40px" e "Fluido de 24 a 28px". A wiki diz que os três maiores são fluidos, e o roadmap da wiki registra a pergunta em aberto "qual é a fórmula?".
- O gerador de tokens copia o tamanho da fonte para o CSS exatamente como está escrito. Um valor com `clamp()` sai igual no CSS, sem mudança no gerador (o espaçamento das páginas e dos cards já usa `clamp()` assim).
- Nenhum teste confere hoje os valores reais de `display`, `h1`, `h2` ou `chip`. Os testes que citam 2,5rem usam dados de exemplo próprios e não mudam. Por isso, "atualizar os testes de tokens" quer dizer acrescentar testes novos para esses valores.
- O tamanho do chip é usado pelo componente Chip e por quatro textos do catálogo (nome e valores dos tokens, descrição dos exemplos de tipografia e rótulo da escala de espaços). O catálogo também cresce de 11px para 12px nesses pontos.
- Com 0,75rem, o estilo `chip` fica igual ao estilo `label` (mesmo tamanho, altura de linha, peso e espaçamento de letra).
- O Chip é texto estático, não é clicável e não tem altura mínima de toque. Os chips clicáveis (seleção de uma opção e filtro) usam o tamanho do texto secundário e a altura mínima de toque, e não usam o tamanho do chip.
- `h1` e `h2` são usados pelos títulos da página, pelo módulo de Markdown, pelo título da seção e pelo catálogo. `display` só aparece no exemplo do catálogo e em quem usa o kit.
- O peso 600 já aparece escrito direto em três lugares do kit: no botão, no link de pular para o conteúdo (quando recebe foco) e no cabeçalho de tabela do Markdown. O kit já tem um espaçamento largo de letra, o do estilo `label` (0,08em), e já tem a cor `surface-chrome` para a faixa escura. Um teste existente proíbe criar outro token de "fundo da marca".

## Regras

- RN-01: O texto do chip tem 0,75rem (12px), em todos os tamanhos de tela e nas duas fontes do chip (mono e corpo). (issue #59; PROPOSTA da designer Rika, a confirmar)
- RN-02: A mudança do chip é só o tamanho do texto. Área de toque, altura de linha e quebra de palavra longa ficam como estão. (PROPOSTA da designer Rika, a confirmar)
- RN-03: Os títulos `display`, `h1` e `h2` variam com a largura da tela entre um mínimo e um máximo: `display` de 2,5rem (40px) a 3,5rem (56px), `h1` de 1,875rem (30px) a 2,5rem (40px), `h2` de 1,5rem (24px) a 1,75rem (28px). (issue #59; PROPOSTA da designer Rika, a confirmar)
- RN-04: O título nunca fica menor que o mínimo nem maior que o máximo, em nenhuma largura de tela. (issue #59)
- RN-05: A variação segue a fórmula do portfólio. Enquanto ela não vier, vale a variação em linha reta entre 360px de largura (tamanho mínimo) e 1200px (tamanho máximo): abaixo de 360px fica no mínimo e acima de 1200px fica no máximo. (PROPOSTA da designer Rika, a confirmar)
- RN-06: Os tamanhos são escritos em `rem`, para seguir o tamanho de fonte que a pessoa escolheu no navegador. (PROPOSTA da designer Rika, a confirmar)
- RN-07: Os títulos continuam legíveis com zoom de 200%. (issue #59)
- RN-08: Os títulos `h3` e `h4` e os demais estilos de texto não mudam. (issue #59, que lista só os três maiores)
- RN-09: Cada um dos três valores do portfólio (peso 600, espaçamento largo de letra, fundo do rodapé) só vira token do kit se mais de um componente do kit ou do portfólio o usar. Caso contrário, fica como valor local de quem o usa. (issue #59)
- RN-10: Um uso só significa valor local. (PROPOSTA da designer Rika, a confirmar)
- RN-11: Para cada um dos três valores fica registrada uma conclusão: entra no kit, com o uso que justifica, ou fica local, com o motivo. (issue #59)
- RN-12: O catálogo e a wiki mostram os valores novos. (issue #59)
- RN-13: Os testes de tokens só mudam depois que a regra estiver confirmada. (issue #59)

## Critérios de aceite

Chip:

- CA-01: QUANDO a página mostra um Chip, em qualquer largura de tela ENTÃO o sistema DEVE mostrar o texto com 0,75rem (12px com o tamanho de fonte padrão do navegador), na fonte mono e na fonte do corpo. (RN-01)
- CA-02: QUANDO um Chip tem uma palavra longa e sem espaços, numa tela de celular (360px ou menos) ENTÃO a palavra DEVE quebrar dentro do chip, sem rolagem para os lados na página, como hoje. Os testes atuais de palavra longa do chip continuam passando sem alteração. (RN-02)
- CA-03: QUANDO a página mostra os chips clicáveis (seleção de uma opção e filtro) ou o esqueleto de chips ENTÃO o sistema DEVE manter a altura mínima de toque e o tamanho de hoje. Os testes atuais desses componentes continuam passando sem alteração. (RN-02)
- CA-04: QUANDO a página mostra um Chip ENTÃO a altura de linha, a borda, o espaçamento interno e a largura mínima do chip curto DEVEM continuar como hoje: só o tamanho do texto muda. (RN-02)

Títulos:

- CA-05: QUANDO a tela tem 360px de largura ou menos (celular) ENTÃO o sistema DEVE mostrar `display` com 40px, `h1` com 30px e `h2` com 24px. (RN-03, RN-04, RN-05)
- CA-06: QUANDO a tela tem 1200px de largura ou mais (computador) ENTÃO o sistema DEVE mostrar `display` com 56px, `h1` com 40px e `h2` com 28px, os mesmos tamanhos de hoje: a tela de computador continua como antes. (RN-03, RN-04, RN-05)
- CA-07: QUANDO a tela tem uma largura entre 360px e 1200px ENTÃO o tamanho de cada título DEVE ficar entre o mínimo e o máximo dele, crescendo junto com a largura. Um teste confere o tamanho em 320px, 360px, 780px, 1200px e 1920px, com tolerância de 0,05px. (RN-03, RN-04, RN-05)
- CA-08: QUANDO a página é vista com zoom de 200% ENTÃO os títulos DEVEM ficar maiores do que com zoom de 100%, nunca menores que o mínimo, e a página não DEVE ganhar rolagem para os lados por causa deles. Um teste confere que, em cada título, o máximo dividido pelo mínimo é no máximo 2,5 (condição que garante que o texto pode dobrar de tamanho com o zoom do navegador). (RN-07)
- CA-09: QUANDO a pessoa muda o tamanho de fonte padrão do navegador ENTÃO o mínimo e o máximo dos títulos DEVEM acompanhar essa escolha. (RN-06)
- CA-10: QUANDO a página mostra títulos `h3`, `h4` ou qualquer outro estilo de texto ENTÃO o tamanho DEVE ser o de hoje. (RN-08)
- CA-11: QUANDO a página mostra os títulos do módulo de Markdown e o título da seção ENTÃO eles DEVEM seguir a mesma variação de `h1` e `h2`, porque usam os mesmos tokens. (RN-03)

Tokens do portfólio:

- CA-12: QUANDO o levantamento termina ENTÃO a especificação DEVE trazer, para cada um dos três valores, a conclusão "entra no kit" com os componentes que o usam, ou "fica local" com o motivo. (RN-09, RN-10, RN-11)
- CA-13: QUANDO um valor é usado por um só componente ENTÃO ele NÃO DEVE virar token do kit. (RN-09, RN-10)
- CA-14: QUANDO um valor entra no kit ENTÃO o token DEVE aparecer no arquivo de tokens, no CSS gerado, no catálogo e na wiki, com um teste que confere o valor. (RN-09, RN-12)

Catálogo, wiki e testes:

- CA-15: QUANDO o catálogo é gerado ENTÃO ele DEVE mostrar o chip com 0,75rem e os títulos `display`, `h1` e `h2` com os valores novos, e os exemplos de tipografia DEVEM variar com a largura da tela. (RN-12)
- CA-16: QUANDO o catálogo é aberto numa tela de 360px ENTÃO a página NÃO DEVE ter rolagem para os lados, inclusive na descrição dos exemplos de tipografia, que passa a mostrar a fórmula dos títulos. (RN-12)
- CA-17: QUANDO alguém lê a wiki ENTÃO DEVE encontrar o chip com 12px (0,75rem), os títulos com o mínimo, o máximo e a fórmula, a pergunta do roadmap sobre os títulos fluidos respondida e a conclusão sobre os três valores do portfólio. (RN-11, RN-12)
- CA-18: QUANDO a suíte de testes roda ENTÃO testes novos DEVEM conferir o tamanho do chip e os valores e limites dos três títulos, e os testes que já existem DEVEM passar sem alteração. Cada teste novo foi escrito depois da confirmação da regra e visto falhando antes da mudança. (RN-13)

## Critérios de sucesso

- Em tela de computador (1200px ou mais), os títulos têm o tamanho de hoje; em celular (360px), têm o mínimo; no meio, crescem junto com a largura.
- O chip tem 12px e continua sem rolagem para os lados em palavra longa; os chips clicáveis não mudam.
- Cada um dos três valores do portfólio tem uma conclusão registrada, com o motivo.
- O catálogo e a wiki mostram os valores novos.
- Typecheck, suíte completa, build e geração do catálogo passam ao fim da fase, os testes novos foram vistos falhando antes da mudança e nenhum teste existente foi alterado.

## Fora do escopo

- Mudar o gerador de tokens: ele já copia o `clamp()` como está.
- Área de toque, altura de linha e quebra de palavra longa do chip (PROPOSTA, item 1 das dúvidas).
- Deixar fluidos os títulos `h3`, `h4` ou outros estilos de texto: a issue cita só os três maiores.
- Trocar o peso 600, o espaçamento de letra ou a cor do rodapé que hoje estão escritos direto nos componentes pelos tokens novos, caso entrem: depende da resposta da dúvida 6.
- Mudar o chip clicável (seleção de uma opção e filtro) e o esqueleto de chips.
- Enviar a wiki: o commit da wiki fica local e o Bruno envia depois do merge.
- Entrada no histórico de mudanças: depende da resposta da dúvida 8.

## Plano de execução

T1 só lê código, por isso roda ao mesmo tempo que as outras. T2, T3 e T4 mexem no mesmo arquivo de tokens e no mesmo arquivo de teste, e o stage do git é compartilhado: rodam em sequência, e cada uma só começa depois do commit da anterior. T4 só existe se o levantamento (T1) concluir que algum valor entra no kit; se nenhum entrar, T4 é cancelada e isso fica registrado. T5 é no clone da wiki e descreve o que foi entregue. Nenhuma tarefa toca em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

Antes de qualquer teste mudar, a regra precisa estar confirmada: T2 espera a resposta da dúvida 1, T3 a da dúvida 3 e T4 a da dúvida 6. Enquanto isso, T1 pode começar assim que a especificação for aprovada.

Cada tarefa de código vira um único commit com teste e mudança juntos (`Feat :sparkles: [#59] ...`): o teste é escrito primeiro e visto falhando antes da mudança. Nunca escrever comentários no código (regra do usuário), nem no CSS, nem no JSON, nem nos testes.

- Fase 1 (paralelo): T1 [P] e T2 (T2 após a dúvida 1)
- Fase 2 (sequencial): T3 (após T2 e a dúvida 3) → T4 (após T1, T3 e a dúvida 6; pode ser cancelada)
- Fase 3: T5 (após T3 e T4)
- Fase 4: T6 (gate de fase)
- Gate de fase: `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog`, as mesmas checagens do CI, rodadas uma vez ao fim das fases 2 e 3 e antes do reviewer.

O projeto não tem linter nem formatador configurados. A checagem de tipos é rápida e fica no gate de cada tarefa de código.

## Tarefas

### T1 [P] Levantamento dos três valores do portfólio

- **O quê:** levantar onde o peso 600, o espaçamento largo de letra e o fundo do rodapé são usados no kit e no portfólio e relatar uma conclusão por valor.
- **Onde:** leitura de `src/` (principalmente `src/styles/components.css`, `src/styles/markdown.css`, `src/styles/base.css` e `src/catalog/catalog.css`) e do portfólio, nos pontos que a designer indicar (dúvida 5). Nenhum arquivo é alterado.
- **Dev:** dev-frontend
- **Depende de:** nada para o kit; a indicação da designer (dúvida 5) para o portfólio
- **Reaproveita:** o que já foi visto nesta especificação: peso 600 escrito direto em `.uk-button`, `.uk-skip-link:focus` e `.uk-markdown th`; o token `letter-spacing-label` (0,08em); a cor `surface-chrome`; o teste de `tokensValues.test.ts` que proíbe token de fundo da marca.
- **Atende:** RN-09, RN-10, RN-11; CA-12, CA-13
- **Pronto quando:**
  - Para cada valor, o relato traz: o valor exato no portfólio, os componentes do kit que o usam (busca em `src/` por `font-weight: 600`, `letter-spacing` e as cores de fundo), os componentes do portfólio que o usam e se o kit já tem um token igual ou próximo (por exemplo, `letter-spacing-label` e `surface-chrome`).
  - Para cada valor, uma conclusão proposta: "entra" (com os componentes que o usam), "fica local" (com o motivo) ou "já existe" (com o token do kit que cobre o uso). Um uso só leva a "fica local".
  - O dev relata à orchestrator, que repassa ao sdd para registrar as conclusões nesta especificação; o dev não edita a especificação.
  - Sem commit: a tarefa não altera arquivos.
- **Teste:** nenhum (levantamento).
- **Gate:** relato completo com os três valores. Sem typecheck: não muda código.
- **Modelo:** padrao
- **Status:** pendente

### T2 Texto do chip em 0,75rem

- **O quê:** trocar o tamanho do estilo `chip` no arquivo de tokens de 0,6875rem para 0,75rem, com teste.
- **Onde:** `tokens/tokens.json` (estilo `chip` do grupo "Rotulos") e `src/tokens/test/tokensValues.test.ts` (novo bloco `describe` de tipografia).
- **Dev:** dev-frontend
- **Depende de:** confirmação da dúvida 1
- **Reaproveita:** os auxiliares `rootBlock` e `declaration` de `tokensValues.test.ts`; o gerador `buildTokensCss` sem mudança.
- **Atende:** RN-01, RN-02, RN-13; CA-01 a CA-04, CA-18
- **Pronto quando:**
  - Teste novo "o chip tem o texto em 0,75rem" confere `--font-size-chip: 0.75rem;` no bloco `:root`, e foi visto falhando antes da troca.
  - No estilo `chip`, só o `fontSize` muda; `lineHeight`, `fontWeight`, `letterSpacing` e `usage` ficam iguais. `.uk-chip` em `components.css` não muda (continua com `line-height: 1.4`, `overflow-wrap: anywhere`, `max-width: 100%` e a largura mínima com `calc-size`).
  - `longWord.test.ts`, `componentTokens.test.ts`, `radioChipGroup.test.ts`, `chipsSkeleton.test.ts`, `Chip.test.tsx` e os testes do servidor passam sem alteração.
  - Verificação manual no catálogo (`npm run catalog`): chip com palavra longa numa tela de 360px quebra dentro do chip, sem rolagem para os lados; os textos do catálogo que usam o tamanho do chip passam a 12px sem rolagem para os lados.
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "o chip tem o texto em 0,75rem" (hoje o valor é 0,6875rem).
- **Gate:** `npm run typecheck` e `node --test src/tokens/test/tokensValues.test.ts src/styles/test/longWord.test.ts src/styles/test/componentTokens.test.ts src/styles/test/radioChipGroup.test.ts src/styles/test/chipsSkeleton.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** economico
- **Status:** pendente

### T3 Títulos display, h1 e h2 fluidos

- **O quê:** trocar o tamanho de `display`, `h1` e `h2` no arquivo de tokens por `clamp()` em `rem` entre o mínimo e o máximo, com testes do valor e dos limites.
- **Onde:** `tokens/tokens.json` (estilos `display`, `h1` e `h2` do grupo "Titulos") e `src/tokens/test/tokensValues.test.ts` (o bloco de tipografia criado em T2).
- **Dev:** dev-frontend
- **Depende de:** T2 (mesmos arquivos; começa só depois do commit de T2) e confirmação da dúvida 3
- **Reaproveita:** o bloco de tipografia de T2; o padrão de `clamp()` já usado em `pad-page` e `pad-card`; o gerador sem mudança. Os consumidores (`base.css`, `markdown.css`, `.uk-section__title` em `components.css`, `catalog.css` e o exemplo de tipografia do catálogo) já usam `var(--font-size-…)` e não mudam.
- **Atende:** RN-03 a RN-08, RN-13; CA-05 a CA-11, CA-15, CA-16, CA-18
- **Pronto quando:**
  - Os valores seguem a fórmula confirmada na dúvida 3. Na falta da fórmula do portfólio, vale a variação em linha reta entre 360px e 1200px, com o termo em `rem` e o termo em `vw` arredondados em 3 casas:
    - `display`: `clamp(2.5rem, 2.071rem + 1.905vw, 3.5rem)`
    - `h1`: `clamp(1.875rem, 1.607rem + 1.19vw, 2.5rem)`
    - `h2`: `clamp(1.5rem, 1.393rem + 0.476vw, 1.75rem)`
    - Conta: inclinação = (máximo − mínimo) / 840px; termo em `vw` = inclinação × 100; termo em `rem` = (mínimo − inclinação × 360px) / 16. A versão arredondada da proposta para `display` (`2.07rem + 1.9vw`) só chega a 56px perto de 1204px; com 3 casas, os três chegam ao mínimo em 360px e ao máximo em 1200px com erro abaixo de 0,01px.
  - `lineHeight`, `fontWeight`, `letterSpacing` e `usage` dos três estilos ficam iguais. `h3`, `h4` e os demais estilos não mudam.
  - Testes novos, vistos falhando antes da troca:
    - "o título X varia de MIN a MAX com a largura da tela": confere a declaração exata `--font-size-X: clamp(...)` no bloco `:root`, para `display`, `h1` e `h2`.
    - "o título X fica no mínimo em 360px e no máximo em 1200px": lê o mínimo, o termo em `rem`, o termo em `vw` e o máximo da declaração gerada, calcula o tamanho em 320px, 360px, 780px, 1200px e 1920px (base de 16px) e confere o mínimo em 320px e 360px, o máximo em 1200px e 1920px, e um valor entre os dois em 780px, com tolerância de 0,05px.
    - "o máximo do título X é no máximo 2,5 vezes o mínimo": condição para o texto poder dobrar com o zoom do navegador.
  - Os testes existentes passam sem alteração, inclusive `buildTokensCss.test.ts` e `buildCatalogHtml.test.ts` (usam dados de exemplo próprios com 2,5rem) e `sectionStyle.test.ts`.
  - Verificação manual no catálogo (`npm run catalog`), nas larguras 360px, 780px e 1280px: os exemplos de `display`, `h1` e `h2` mostram o mínimo, um tamanho intermediário e o máximo; em 1280px a tela fica igual à de hoje; em 360px não há rolagem para os lados, inclusive na linha de descrição que mostra a fórmula; com zoom de 200%, os títulos ficam maiores e sem rolagem para os lados.
  - Se a linha de descrição com a fórmula causar rolagem para os lados em 360px, o dev para e relata, sem mudar o catálogo por conta própria (dúvida 4).
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "o título display varia de 2,5rem a 3,5rem com a largura da tela" (hoje o valor é fixo em 3,5rem).
- **Gate:** `npm run typecheck` e `node --test src/tokens/test/tokensValues.test.ts src/tokens/test/buildTokensCss.test.ts src/catalog/test/buildCatalogHtml.test.ts src/styles/test/sectionStyle.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** pendente

### T4 Tokens do portfólio que entrarem no kit (condicional)

- **O quê:** acrescentar ao arquivo de tokens só os valores que T1 concluiu que entram no kit, com teste de cada um.
- **Onde:** `tokens/tokens.json` (no grupo que a designer indicar) e `src/tokens/test/tokensValues.test.ts`. Se a dúvida 6 pedir a troca nos componentes, também os arquivos de estilo apontados por T1.
- **Dev:** dev-frontend
- **Depende de:** T1, T3 (mesmos arquivos; começa só depois do commit de T3) e confirmação da dúvida 6 (nomes, valores e se os componentes passam a usar o token)
- **Reaproveita:** os tipos de token simples (`PlainToken`) e temáticos (`ThemedToken`) e o gerador sem mudança; os testes de valor de `tokensValues.test.ts` como modelo.
- **Atende:** RN-09, RN-10, RN-11, RN-13; CA-13, CA-14, CA-18
- **Pronto quando:**
  - Cada token novo tem o nome e o valor confirmados pela designer, um teste que confere a declaração no CSS gerado (visto falhando antes) e, se for cor, valor nos dois temas.
  - Nenhum valor com um uso só vira token.
  - O teste que proíbe token de fundo da marca continua passando sem alteração; se o fundo do rodapé entrar com um nome que esse teste proíbe, o dev para e relata.
  - Se nenhum valor entrar, a tarefa é cancelada e o motivo vai para o relato.
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: um teste de valor por token novo.
- **Gate:** `npm run typecheck` e `node --test src/tokens/test/tokensValues.test.ts`, mais os testes dos arquivos de estilo, se algum mudar. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** pendente

### T5 Wiki com os valores novos

- **O quê:** atualizar a wiki com o chip em 12px, os títulos fluidos com a fórmula e a conclusão sobre os três valores do portfólio.
- **Onde:** `/home/felipe/pessoal/ui-kit.wiki-clone/Fundamentos-Tipografia.md`, `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-Chip.md` e `/home/felipe/pessoal/ui-kit.wiki-clone/Roadmap-do-pacote-npm.md`, mais a página de fundamentos do token que entrar em T4 (por exemplo, `Fundamentos-Cor.md`), só no clone.
- **Dev:** dev-frontend
- **Depende de:** T3 e T4 (a wiki descreve o que foi entregue)
- **Reaproveita:** a tabela de tipografia e a frase "Os três maiores são fluidos por `clamp()`" de `Fundamentos-Tipografia.md`.
- **Atende:** RN-11, RN-12; CA-17
- **Pronto quando:**
  - `Fundamentos-Tipografia.md`: a frase sobre o arquivo de tokens deixa de dizer que `display` vale `3.5rem` e passa a dizer que os três maiores estão em `clamp()`, com o mínimo em 360px e o máximo em 1200px; a tabela mostra o chip com 12px; uma linha mostra a fórmula de cada título.
  - `Componente-Chip.md`: "Fonte mono por padrão, 12px".
  - `Roadmap-do-pacote-npm.md`: a pergunta "Títulos fluidos... qual é a fórmula?" passa a respondida, com a fórmula e a referência à issue #59.
  - A conclusão sobre os três valores do portfólio fica registrada na página de fundamentos correspondente (entra, com o uso; fica local, com o motivo).
  - Antes de editar, `git pull --rebase` no clone. Commit local só dos arquivos alterados, com caminhos explícitos (`git commit -m "Docs :bulb: [#59] ..." -- Fundamentos-Tipografia.md Componente-Chip.md Roadmap-do-pacote-npm.md`), sem push: o Bruno envia depois do merge.
  - `git show --stat HEAD` no clone mostra só esses arquivos.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das páginas conferindo os pontos acima e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** pendente

### T6 Gate de fase

- **O quê:** rodar as checagens completas do projeto, as mesmas do CI, depois de T2 a T5 e antes do reviewer.
- **Onde:** worktree da tarefa.
- **Dev:** dev-frontend
- **Depende de:** T2, T3, T4 (ou o registro de que foi cancelada) e T5
- **Reaproveita:** os comandos do `package.json` e do CI.
- **Atende:** critérios de sucesso
- **Pronto quando:** `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog` passam, com a contagem de testes registrada.
- **Teste:** nenhum novo.
- **Gate:** `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog`.
- **Modelo:** economico
- **Status:** pendente

## Dúvidas

Product-owner e designer (Rika):

1. **Chip (PROPOSTA):** confirmar que a mudança é só o tamanho do texto, de 0,6875rem para 0,75rem, sem mexer em área de toque, altura de linha nem quebra de palavra longa. O Chip não é clicável e não tem altura mínima de toque; o critério de "área de toque suficiente" foi lido como "os chips clicáveis continuam com a altura mínima de toque de hoje e nada muda neles". Confirmar essa leitura. Bloqueia T2.
2. **Chip igual ao rótulo:** com 0,75rem, o estilo `chip` fica idêntico ao `label` (tamanho, altura de linha, peso e espaçamento). Pela regra de não ter tokens repetidos, o `chip` continua um estilo próprio ou passa a seguir o `label`? Por padrão, continua próprio. Os textos do catálogo que usam o tamanho do chip também crescem para 12px: confirmar que isso é aceitável.
3. **Títulos fluidos (PROPOSTA):** confirmar os mínimos e máximos (`display` 2,5rem a 3,5rem, `h1` 1,875rem a 2,5rem, `h2` 1,5rem a 1,75rem), o `clamp()` em rem e a fórmula. Se o portfólio tiver fórmula própria, enviá-la; senão, vale a linha reta entre 360px e 1200px, com as fórmulas da T3 em 3 casas (a versão `2.07rem + 1.9vw` da proposta chega a 56px só perto de 1204px). Bloqueia T3.
4. **Descrição no catálogo:** a linha de descrição de cada exemplo de tipografia mostra o tamanho exatamente como está nos tokens, e passará a mostrar a fórmula inteira do `clamp()`. Serve assim, ou a designer prefere "40 a 56px"? Por padrão, fica como está, sem mudar o catálogo.
5. **Onde olhar no portfólio:** indicar os componentes do portfólio que usam o peso 600, o espaçamento largo de letra e o fundo do rodapé, e os valores exatos. Necessária para terminar T1.
6. **Tokens que entrarem (PROPOSTA de um uso só = local):** confirmar a regra de que um uso só fica local; para cada valor que entrar, confirmar o nome e o grupo do token; e decidir se os componentes do kit que hoje escrevem o valor direto (por exemplo, o peso 600 no botão, no link de pular para o conteúdo e na tabela do Markdown) passam a usar o token nesta tarefa ou em outra. Por padrão, em outra. Bloqueia T4.
7. **Espaçamento e fundo que o kit já tem:** se o espaçamento largo do portfólio for 0,08em, ele já existe no kit no estilo `label`; se o fundo do rodapé for a faixa escura, ele já existe como `surface-chrome`. Nesses casos, a conclusão é "já existe" e não entra token novo? Confirmar.

Usuário:

8. **Histórico de mudanças:** a pré-versão já está publicada, e esta tarefa muda o tamanho do chip e dos títulos para quem usa o kit. Entra uma linha no histórico de mudanças nesta branch, ou isso fica para a próxima pré-versão?
