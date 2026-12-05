# Endurecer os testes de estilo e limpar conversões de tipo da suíte

> Status: implementada
> Tipo: funcionalidade
> Tamanho: media
> Branch: test/27-endurecer-testes-de-estilo
> Criada em: 2026-12-05

Escopo: itens 1 a 3 da issue #27. O item 4 (levar à principal a troca da asserção de não nulo do commit 8ffa2a7) fica para outro pull request. O pull request desta branch usa "Parte da #27", sem `Closes`.

## Objetivo

Hoje alguns testes de estilo passam mesmo quando a regra que deviam proteger está quebrada, e parte da suíte usa conversões de tipo e asserções de não nulo que escondem erros. Esta tarefa endurece dois testes de estilo dos botões (as exclusões do hover e o estado desabilitado) e troca as conversões e asserções dos testes por tipagem correta. Nenhum comportamento, estilo ou valor de design do kit muda: só os testes.

## Regras

- **RN-01** O teste das exclusões do hover prova que a exclusão do estado desabilitado está no mesmo elemento do hover, e não só em algum lugar do seletor. Se a exclusão for parar em outro elemento, em outro componente ou em outro formato de seletor, o teste falha. Fonte: product-owner (Rika), a partir da sugestão s4 do reviewer na #9.
- **RN-02** O teste do estado desabilitado falha quando uma regra que vem depois devolve a opacidade total ao botão desabilitado. Sem essa regra, ele passa. Fonte: product-owner (Rika), a partir da sugestão s5 do reviewer na #9.
- **RN-03** Os testes não usam conversões de tipo nem asserções de não nulo. Elas são trocadas por tipagem correta ou por uma checagem explícita que falha com uma mensagem clara. Fonte: product-owner (Rika) e issue #27 ("Não restam conversões de tipo nem asserções de não nulo nos testes"). Alcance decidido pelo usuário (D-01 e D-02): todas as ocorrências do inventário, ou seja, 13 conversões `as <Tipo>`, 9 `as const` e 17 asserções de não nulo, nos testes e nos auxiliares das pastas de teste. Única exceção (D-03): a linha 34 do teste do conteúdo do pacote fica para o pull request do item 4 (commit 8ffa2a7). Parâmetros de tipo em buscas de elementos e em referências continuam permitidos (D-06).
- **RN-04** Só os arquivos de teste mudam: os testes e os auxiliares que ficam nas pastas de teste. Comportamento, estilo e valores de design do kit não mudam. Nenhum teste é apagado nem afrouxado. Fonte: usuário.
- **RN-05** Se um tipo do kit impedir a tipagem correta de um teste, o dev para e avisa, sem mexer no tipo do kit. Fonte: usuário.
- **RN-06** A suíte inteira, a checagem de tipos e o build continuam passando. Fonte: issue #27.

## Critérios de aceite

- **CA-01** QUANDO a exclusão do estado desabilitado está no mesmo elemento do hover, como acontece hoje no botão de ícone e no botão discreto, ENTÃO o teste das exclusões do hover DEVE passar. Cobre RN-01 e RN-04.
- **CA-02** QUANDO a exclusão do estado desabilitado é colocada em outro elemento do mesmo seletor, por exemplo em um elemento de dentro ou de fora do botão, ENTÃO o teste das exclusões do hover DEVE falhar. Cobre RN-01.
- **CA-03** QUANDO a exclusão é colocada em outro componente, seja na mesma lista de seletores ou ao lado do botão, ou é escrita em outro formato (dentro de um agrupamento, em vez de direto no botão), ENTÃO o teste das exclusões do hover DEVE falhar. Cobre RN-01.
- **CA-04** QUANDO uma das duas exclusões (atributo de desabilitado ou marcação de desabilitado para leitores de tela) falta no hover ENTÃO o teste DEVE continuar falhando, como já falha hoje. Cobre RN-01 e RN-04.
- **CA-05** QUANDO uma regra posterior, com o mesmo seletor do botão de ícone desabilitado, devolve a opacidade total (escrita como 1 ou como 100%) ENTÃO o teste do estado desabilitado DEVE falhar. Cobre RN-02.
- **CA-06** QUANDO não existe regra posterior que mude a opacidade do botão de ícone desabilitado ENTÃO o teste do estado desabilitado DEVE passar, tanto para o atributo de desabilitado quanto para a marcação de desabilitado para leitores de tela. Cobre RN-02 e RN-04.
- **CA-07** QUANDO a opacidade de metade ou o cursor de não permitido somem do botão de ícone desabilitado ENTÃO o teste do estado desabilitado DEVE continuar falhando, como já falha hoje. Cobre RN-02 e RN-04.
- **CA-08** QUANDO se procura, em todos os arquivos das pastas de teste, conversão de tipo (`as <Tipo>` ou `as const`) ou asserção de não nulo ENTÃO a busca NÃO DEVE encontrar nenhuma, exceto a da linha 34 do teste do conteúdo do pacote, que sai no pull request do item 4. Cobre RN-03.
- **CA-09** QUANDO um valor que antes era forçado como existente não existe de fato (por exemplo, uma fonte esperada não aparece no estilo gerado) ENTÃO o teste DEVE falhar com uma mensagem clara, e não com um erro genérico de valor ausente. Cobre RN-03.
- **CA-10** QUANDO a suíte inteira, a checagem de tipos e o build rodam no fim ENTÃO todos DEVEM passar, com a mesma quantidade de testes de antes ou mais. Cobre RN-04 e RN-06.
- **CA-11** QUANDO se compara a branch com a principal ENTÃO só arquivos das pastas de teste e esta especificação DEVEM aparecer como alterados. Cobre RN-04 e RN-05.

## Critérios de sucesso

- Cada teste endurecido (itens 1 e 2) foi visto passando com a regra errada antes da mudança e falhando com ela depois. Sem a regra errada, ele passa. A evidência fica registrada no status das tarefas.
- A busca do CA-08 volta só com a exceção da linha 34 do teste do conteúdo do pacote.
- Suíte, checagem de tipos e build passam, e o estilo do kit fica igual ao da principal.

## Fora do escopo

- Item 4 da issue (commit 8ffa2a7): vai em outro pull request (usuário). A linha 34 do teste do conteúdo do pacote, que os dois tocam, fica com o pull request do item 4 (D-03).
- Mudar comportamento, estilo ou valores de design do kit, e apagar ou afrouxar testes (usuário).
- Pegar uma regra de opacidade total com outro seletor (mais específico ou de outra variante) ou com prioridade forçada: a sugestão s5 fala do mesmo seletor. Decidido na D-05. A descrição do pull request anota que a cobertura é só de regra posterior com o mesmo seletor.
- Criar testes novos para o que hoje não tem teste, como as exclusões do hover do botão principal e do secundário e a opacidade do botão comum desabilitado: a issue pede para endurecer, não para cobrir mais. Decidido na D-04.
- Parâmetros de tipo em buscas de elementos e em referências (`querySelector<T>` e `createRef<T>`): não são conversões e continuam permitidos (D-06).
- Juntar as funções de contraste de cor que aparecem repetidas em três arquivos de teste: é refatoração que ninguém pediu.

## Plano de execução

- **Preparação:** a worktree não tem dependências instaladas, e as da pasta principal estão incompletas (faltam o empacotador e o React). Antes da primeira tarefa, rode `npm ci` na worktree.
- **Typecheck:** cerca de 1 s, não é lento. Fica no gate de cada tarefa.
- **CI, lint e formatador:** o repositório não tem CI, linter nem formatador. Lint e formatação não se aplicam.
- **Comandos:** `npx tsc` (o mesmo que `npm run typecheck`), `npm test` (roda `test:node` e `test:components`) e `npm run build`.
- **Mutações (itens 1 e 2):** a prova de que o teste pega a regra errada muda a folha de estilos, que não pode ser alterada nesta branch. Faça as mutações em uma worktree isolada (`git worktree add ../ui-kit-worktrees/test-27-mutacao HEAD --detach`, com `npm ci` ou as dependências da worktree da tarefa), rode o teste lá, registre o resultado e remova a worktree (`git worktree remove`). Nunca commite uma mutação.
- **Commits:** atômicos, no formato `Test :test_tube: [#27] <descrição>`, sempre pelo caminho exato dos arquivos. Sem comentários no código.

Fases:

- **Fase 1 (paralelo):** T1 [P], T3 [P], T4 [P], T5 [P] e T6 [P]. A T6 entra (D-01). A T5 não mexe na linha 34 do teste do conteúdo do pacote (D-03).
- **Fase 2 (sequencial):** T2, depois da T1, porque as duas mexem no mesmo arquivo de teste do botão de ícone.
  - Gate de fase (ao fim da Fase 2, antes do reviewer): `npx tsc`, `npm test` (suíte inteira) e `npm run build`. Rode também a busca do CA-08 e `git diff --name-only main...HEAD` para o CA-11. Lint e formatação não se aplicam.

## Tarefas

### T1 [P] Exigir as exclusões do hover no mesmo elemento do hover

- **O quê:** o teste das exclusões do hover do botão de ícone e do botão discreto passa a exigir as duas exclusões no mesmo elemento que tem o hover.
- **Onde:** `src/styles/test/iconButtonMotion.test.ts` (teste "todo hover só se aplica a um botão que está disponível, e só onde há ponteiro") e `src/styles/test/buttonMotion.test.ts` (teste "todo hover do ghost só se aplica a um botão disponível e só onde há ponteiro"). Se a checagem for compartilhada, use um auxiliar novo em `src/styles/test/`, que serve aos dois testes.
- **Dev:** Davi (frontend).
- **Depende de:** nada.
- **Reaproveita:** `findRules` e `extractMediaBlocks` de `src/styles/test/`. Hoje os dois testes usam `selector.includes(exclusion)` no seletor inteiro, e por isso passam com a exclusão em qualquer lugar dele.
- **Atende:** RN-01, RN-04; CA-01 a CA-04.
- **Pronto quando:**
  - O teste isola a parte do seletor que tem `.uk-icon-button:hover` (ou `.uk-button--ghost:hover`), sem atravessar espaço, `>`, `+` ou `~`, e exige `:not(:disabled)` e `:not([aria-disabled="true"])` diretamente nessa parte, fora de `:is()` e `:where()`.
  - Mutações vistas passando no teste atual e falhando no novo, uma por vez, dentro do `@media (hover: hover)` (CA-02 e CA-03):
    - `.uk-icon-button:hover .uk-icon:not(:disabled):not([aria-disabled="true"])`
    - `:not(:disabled):not([aria-disabled="true"]) > .uk-icon-button:hover`
    - `.uk-icon-button:hover:is(:not(:disabled):not([aria-disabled="true"]))`
    - exclusões em outro componente vizinho: `.uk-chip:not(:disabled):not([aria-disabled="true"]) + .uk-icon-button:hover`
    - as mesmas quatro formas no hover do ghost.
  - Mutações que já falham hoje continuam falhando (CA-04):
    - tirar uma das duas exclusões;
    - mover o hover para fora do `@media`;
    - pôr as exclusões em outro componente da mesma lista, como `.uk-icon-button:hover, .uk-chip:not(:disabled):not([aria-disabled="true"])`. Ela já falha hoje porque o teste separa a lista pelas vírgulas.
  - Com o CSS atual, os dois testes passam (CA-01).
  - Commit: `Test :test_tube: [#27] Exige as exclusões do desabilitado no mesmo elemento do hover`.
- **Teste:** unitário (`node:test`). O vermelho é o próprio teste endurecido rodando contra cada mutação (feitas na worktree isolada), não contra o CSS atual. Registre no status a mutação, o resultado no teste antigo (passa) e no novo (falha).
- **Gate:** `npx tsc`, `node --test src/styles/test/iconButtonMotion.test.ts src/styles/test/buttonMotion.test.ts` e `npm test`. Lint e formatação não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 1392b64; ajuste da revisão em fe12aae). Gate: `npx tsc` ok, testes de estilo ok, `npm test` ok (325 de node, 254 de componentes), `npm run build` ok.
  - Mutações na worktree isolada (removida), nos dois botões. As do hover foram acrescentadas dentro de um bloco `@media (hover: hover)` no fim da folha de estilos (só as da T2 vão soltas no fim). Teste antigo passou e o novo falhou em: exclusões em elemento filho, em elemento pai, dentro de `:is()` e em componente vizinho (8 casos). Já falhavam no antigo e continuam falhando: uma exclusão a menos e hover em lista com outro componente (4 casos). Sem mutação, tudo passa.
  - Revisão (S1): o auxiliar passou a aceitar as exclusões em qualquer ordem e antes do hover, exige-as fora de `:is()` e `:where()` e não corta o seletor em `~` dentro de colchetes. Teste do auxiliar novo (`availableHover.test.ts`): antes da mudança falhavam "outra ordem" e "exclusões antes do hover" (as exclusões esperadas só aceitavam a ordem fixa e depois do hover). As 12 mutações foram repetidas e continuam falhando.
  - Revisão (B2 e S5): o auxiliar passou a separar o elemento do hover em partes de nível de fora e exige o componente, o hover e as duas exclusões como partes inteiras, ignorando o que está dentro de qualquer parêntese. Isso recusa as exclusões dentro de `:has()`, de outro `:not()` e de `:not()` com outro elemento, e um componente de nome maior que começa igual (`.uk-icon-button-group`). Antes da mudança, os quatro casos novos do `availableHover.test.ts` falhavam. As mutações com `:has()`, `:not()` dentro de `:not()`, `:is()` e elemento de dentro foram repetidas no CSS e falham nos dois botões. O caso do componente de nome maior só é coberto pelo teste do auxiliar, porque os testes de CSS já filtram o seletor pelo nome exato.

### T2 Exigir que a última opacidade do botão de ícone desabilitado seja a metade

- **O quê:** o teste do estado desabilitado do botão de ícone passa a conferir a última opacidade declarada para o seletor, e não só se a metade aparece em algum lugar.
- **Onde:** `src/styles/test/iconButtonMotion.test.ts` (testes "desabilitado por o atributo disabled..." e "desabilitado por o atributo aria-disabled...").
- **Dev:** Davi (frontend).
- **Depende de:** T1 (mesmo arquivo).
- **Reaproveita:** `findRules`. Hoje o teste junta as declarações de todas as regras do seletor e procura `opacity: 0.5`, então uma regra posterior com `opacity: 1` passa despercebida.
- **Atende:** RN-02, RN-04; CA-05 a CA-07.
- **Pronto quando:**
  - O teste pega todas as regras que têm o seletor de desabilitado, sozinho ou em lista, dentro ou fora de `@media`, na ordem do arquivo. A última opacidade declarada precisa ser `0.5`. O cursor de não permitido continua exigido.
  - Mutações vistas passando no teste atual e falhando no novo (CA-05), cada uma no fim do arquivo:
    - `.uk-icon-button:disabled { opacity: 1; }`
    - `.uk-icon-button[aria-disabled="true"] { opacity: 100%; }`
    - `.uk-icon-button:disabled, .uk-icon-button[aria-disabled="true"] { opacity: 1; }`
  - Mutações que já falham hoje continuam falhando: tirar a opacidade e tirar o cursor (CA-07).
  - Com o CSS atual, os dois testes passam (CA-06).
  - Commit: `Test :test_tube: [#27] Exige que a última opacidade do botão de ícone desabilitado seja a metade`.
- **Teste:** unitário (`node:test`). O vermelho vem das mutações na worktree isolada, como na T1. Registre cada mutação e o resultado nos dois testes, o antigo e o novo.
- **Gate:** `npx tsc`, `node --test src/styles/test/iconButtonMotion.test.ts` e `npm test`. Lint e formatação não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit e0a25d8). Gate: `npx tsc` ok, teste do botão de ícone ok, `npm test` ok, build ok.
  - Mutações na worktree isolada, no fim da folha de estilos. Teste antigo passou e o novo falhou em: `.uk-icon-button:disabled { opacity: 1; }`, `.uk-icon-button[aria-disabled="true"] { opacity: 100%; }` e a regra em lista com `opacity: 1` (neste último o novo falhou nos dois testes). Sem mutação, passa.

### Inventário do item 3 (busca exaustiva)

Busca em todos os arquivos versionados das pastas de teste e em todo `*.test.*` (49 arquivos), incluindo os auxiliares das pastas de teste. Termos buscados: ` as ` seguido de tipo, `as const` e `!` usado como asserção de não nulo (fora de `!=`, `!==` e da negação). `satisfies` e conversão no formato `<Tipo>valor` não aparecem.

Conversões de tipo `as <Tipo>` (13):

- `src/catalog/test/buildCatalogHtml.test.ts`: linhas 163, 331 e 362 (`designSystemTokens as DesignTokens`). São 3, e não 2 como na contagem da PO.
- `src/catalog/test/buildCatalogHtml.test.ts`: linhas 333 e 364 (`globalThis as Record<string, unknown>`). São 2, e não 1.
- `src/styles/test/tokenContrast.ts` (auxiliar da pasta de teste): linhas 12 e 29 (`as [number, number, number]` e `as [number, number]`).
- `src/tokens/test/buildTokensCss.test.ts`: linhas 303 e 308 (as mesmas conversões em forma de lista fixa).
- `src/tokens/test/tokensValues.test.ts`: linhas 132 (formato da lista de cores), 138 (`reference[1] as string`), 145 e 150 (listas fixas).

Asserções de não nulo `!` (17):

- `scripts/test/packageContents.test.ts`: linhas 34 e 60. A linha 34 é a mesma que o commit 8ffa2a7 corrige e fica de fora desta branch (D-03).
- `src/styles/test/base.test.ts`: linha 22.
- `src/tokens/test/buildFontsCss.test.ts`: linhas 48, 49, 50, 51, 86, 93, 101, 102, 103, 104, 110, 111 e 112.
- `src/tokens/test/buildTokensCss.test.ts`: linha 385.

`as const` (9, entram pela D-01):

- `src/catalog/test/catalogThemeButton.test.ts`: linha 18.
- `src/styles/test/secondaryButtonBorder.test.ts`: linha 24.
- `src/tokens/test/buildTokensCss.test.ts`: linha 396.
- `src/components/test/Button.test.tsx`: linhas 17 e 23.
- `src/components/test/Icon.test.tsx`: linha 39.
- `src/components/test/Skeleton.test.tsx`: linhas 6 e 7.
- `src/components/test/Spinner.test.tsx`: linha 58.

Observações:

- `scripts/test/build.test.ts` não tem ocorrência. O único `as` ali é `import * as`, dentro de um texto gerado para o consumidor de teste. As conversões e o `!` desse arquivo já saíram na #9 (S3, commit 0955fcb).
- Sondagem feita em uma worktree isolada, já removida, com `noUncheckedIndexedAccess` ligado no projeto:
  - Tirar só as três `as DesignTokens`, a da linha 132 de `tokensValues` e o `!` de `base.test.ts` não gera erro de tipo.
  - Tirar o `globalThis as Record<...>` gera erros de tipo (janela do jsdom incompatível com a janela do navegador e índice por texto em `globalThis`). Pede outro jeito de guardar e devolver as variáveis globais, não só apagar a conversão.
  - As listas fixas e os demais `!` geram "pode ser indefinido" e pedem desestruturação com checagem explícita.
- `querySelector<HTMLButtonElement>` (em `buildCatalogHtml.test.ts` e `initThemeSwitcher.test.ts`) e `createRef<HTMLButtonElement>` (em `Button.test.tsx` e `IconButton.test.tsx`) são parâmetros de tipo, não conversões com `as`. Continuam permitidos (D-06).

### T3 [P] Tirar conversões e asserções de não nulo dos testes de tokens e de contraste

- **O quê:** trocar por tipagem correta as conversões e os `!` dos testes de tokens e do auxiliar de contraste.
- **Onde:** `src/styles/test/tokenContrast.ts`, `src/tokens/test/buildTokensCss.test.ts` (303, 308, 385 e 396), `src/tokens/test/tokensValues.test.ts` (132, 138, 145 e 150) e `src/tokens/test/buildFontsCss.test.ts` (as 13 linhas do inventário).
- **Dev:** Davi (frontend).
- **Depende de:** nada.
- **Reaproveita:** o padrão do commit 8ffa2a7 (desestruturar e conferir com `assert.ok(valor, "mensagem")` antes de usar) e o da S3 da #9 (`assert.ok` e checagens explícitas no lugar de `!`).
- **Atende:** RN-03, RN-04, RN-05; CA-08 a CA-10.
- **Pronto quando:**
  - Nenhuma ocorrência do inventário fica nesses arquivos.
  - Onde um valor pode faltar, o teste falha com mensagem clara em vez de seguir com valor indefinido (CA-09).
  - Os testes de contraste e de fontes passam com os mesmos resultados de antes.
  - Se um tipo do kit impedir a tipagem, o dev para e avisa (RN-05).
  - Commit: `Test :test_tube: [#27] Troca conversões e asserções de não nulo dos testes de tokens por tipagem`.
- **Teste:** nenhum novo. É refatoração de tipos, coberta pela suíte e pelo typecheck. A contagem de testes não diminui.
- **Gate:** `npx tsc`, `node --test src/tokens/test/*.test.ts src/styles/test/*.test.ts` e `npm test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 27968e9). Gate: `npx tsc` ok, testes de tokens e estilo ok (207), `npm test` ok. O `as const` da linha 396 de `buildTokensCss.test.ts` saiu no commit da T6 (15c733a), e não neste.

### T4 [P] Tirar conversões do teste do catálogo

- **O quê:** tirar as três conversões dos tokens do design system e as duas que tratam `globalThis` como dicionário no teste do catálogo.
- **Onde:** `src/catalog/test/buildCatalogHtml.test.ts` (163, 331, 333, 362 e 364).
- **Dev:** Davi (frontend).
- **Depende de:** nada.
- **Reaproveita:** a sondagem mostrou que as três `as DesignTokens` saem sem erro de tipo. Para `globalThis`, use um meio tipado de ler, gravar e apagar propriedades globais, como `Reflect.get`, `Reflect.set`, `Reflect.deleteProperty` ou `Object.defineProperty`, que já existem na plataforma. A escolha é do dev.
- **Atende:** RN-03, RN-04, RN-05; CA-08, CA-10.
- **Pronto quando:**
  - Nenhuma conversão fica no arquivo.
  - Os dois testes de acessibilidade com o axe continuam passando e continuam devolvendo `window` e `document` globais ao estado anterior, inclusive quando não existiam antes.
  - Commit: `Test :test_tube: [#27] Tira as conversões de tipo do teste do catálogo`.
- **Teste:** nenhum novo. É refatoração de tipos, coberta pela suíte e pelo typecheck.
- **Gate:** `npx tsc`, `node --test src/catalog/test/buildCatalogHtml.test.ts` e `npm test`. Lint e formatação não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit aa82618). Gate: `npx tsc` ok, teste do catálogo ok, `npm test` ok. As conversões de `globalThis` foram trocadas por `Reflect.get`, `Reflect.set` e `Reflect.deleteProperty`.

### T5 [P] Tirar asserções de não nulo do teste do pacote e do teste do estilo base

- **O quê:** trocar os `!` por checagem explícita no teste do conteúdo do pacote e no teste do estilo base.
- **Onde:** `scripts/test/packageContents.test.ts` (só a linha 60; a linha 34 fica para o pull request do item 4, D-03) e `src/styles/test/base.test.ts` (linha 22).
- **Dev:** Davi (frontend).
- **Depende de:** nada.
- **Reaproveita:** a correção do commit 8ffa2a7 (`const [report] = reports`, `assert.ok(report, "o npm não devolveu o relatório do pacote")`). A linha 34 não é tocada nesta branch, para não conflitar com o pull request do item 4.
- **Atende:** RN-03, RN-04; CA-08 a CA-10.
- **Pronto quando:**
  - Os `!` do escopo decidido saem, e a falta do valor gera falha com mensagem clara.
  - O teste do conteúdo do pacote e o do estilo base continuam passando.
  - Commit: `Test :test_tube: [#27] Troca as asserções de não nulo dos testes do pacote e do estilo base`.
- **Teste:** nenhum novo. É refatoração de tipos, coberta pela suíte e pelo typecheck.
- **Gate:** `npx tsc`, `node --test scripts/test/packageContents.test.ts src/styles/test/base.test.ts` e `npm test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 6ea7139; ajuste da revisão em 825d7d6). A linha 34 de `packageContents.test.ts` ficou de fora, por decisão (D-03). Gate: `npx tsc` ok, testes do pacote e do estilo base ok, `npm test` ok.

### T6 [P] Tirar `as const` dos testes

- **O quê:** trocar o `as const` por listas com tipo declarado (D-01).
- **Onde:** `src/catalog/test/catalogThemeButton.test.ts` (18), `src/styles/test/secondaryButtonBorder.test.ts` (24), `src/components/test/Button.test.tsx` (17 e 23), `src/components/test/Icon.test.tsx` (39), `src/components/test/Skeleton.test.tsx` (6 e 7) e `src/components/test/Spinner.test.tsx` (58). A linha 396 de `buildTokensCss.test.ts` fica com a T3.
- **Dev:** Davi (frontend).
- **Depende de:** nada.
- **Reaproveita:** os tipos de propriedades e de tamanhos que o kit já exporta, como os de ícone e de tema. Se o tipo necessário não for exportado, o dev para e avisa (RN-05), sem exportá-lo.
- **Atende:** RN-03, RN-04, RN-05; CA-08, CA-10.
- **Pronto quando:**
  - Nenhum `as const` fica nos testes.
  - Os testes de tipo (`expectTypeOf`) e os testes parametrizados continuam com as mesmas variações e os mesmos nomes.
  - Commit: `Test :test_tube: [#27] Troca as const por listas tipadas nos testes`.
- **Teste:** nenhum novo. É refatoração de tipos, coberta pela suíte e pelo typecheck.
- **Gate:** `npx tsc`, `npx vitest run src/components/test`, `node --test src/catalog/test/catalogThemeButton.test.ts src/styles/test/secondaryButtonBorder.test.ts` e `npm test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 15c733a). Gate: `npx tsc` ok, testes de componentes ok (254), `npm test` ok, build ok. Inclui a linha 396 de `buildTokensCss.test.ts`, que o plano previa na T3.

## Dúvidas

### Para o product-owner

Nenhuma em aberto.

### Para o usuário

Nenhuma em aberto.

### Respondidas

Decisões do usuário, repassadas pelo Davi em 2026-12-05, junto com a aprovação da especificação:

- **D-01** `as const` conta como conversão de tipo? Sim. As 9 ocorrências entram, e a T6 também.
- **D-02** O escopo é a lista de 5 da PO ou todas as ocorrências? Todas: 13 `as <Tipo>`, 9 `as const` e 17 `!`.
- **D-03** A linha 34 do teste do conteúdo do pacote entra aqui? Não. Ela fica para o pull request do item 4 (commit 8ffa2a7). A T5 só mexe na linha 60 desse teste e no teste do estilo base, e o critério final (CA-08) admite essa exceção.
- **D-04** As exclusões do hover do botão principal e do secundário, e a opacidade do botão comum desabilitado, entram? Não.
- **D-05** O teste do desabilitado pega também uma regra com seletor mais específico ou com prioridade forçada? Não. A descrição do pull request anota que a cobertura é só de regra posterior com o mesmo seletor.
- **D-06** `querySelector<T>` e `createRef<T>` contam como conversão? Não. Continuam permitidos.
