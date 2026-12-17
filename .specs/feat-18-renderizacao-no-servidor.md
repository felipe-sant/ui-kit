# Garantir que o kit renderiza no servidor e na geração prévia de páginas

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/18-renderizacao-no-servidor
> Criada em: 2026-12-17

Issue: #18

## Objetivo

Provar, com testes automáticos, que o kit funciona quando as páginas são montadas no servidor ou geradas antes da publicação, sem navegador. O portfólio gera páginas prévias durante a publicação: se algum componente do kit tentar usar a janela ou o documento do navegador ao ser carregado ou desenhado, a publicação quebra e o site não sai. A prova tem de cobrir o kit inteiro de forma automática, incluindo os componentes que entrarem depois, sem depender de alguém lembrar de acrescentar cada um a uma lista, e sem repetir o que os testes de cada componente já conferem.

## Regras

- RN-01: Nenhuma parte do kit usa a janela nem o documento do navegador no momento em que é carregada. Vale para a entrada principal, para a entrada do módulo de Markdown e para cada arquivo do código do kit, um por um, fora as partes que não vão para o pacote (testes, ferramentas de teste, catálogo, build e scripts). (issue #18; partes de fora: usuário)
- RN-02: Cada componente que o kit oferece, nas duas entradas (principal e Markdown), é desenhado como texto no servidor sem erro. (issue #18; inclusão do Markdown: usuário)
- RN-03: O teste descobre sozinho o que verificar, a partir do que o pacote oferece e dos arquivos de componentes e do Markdown, sem lista manual. Um componente ou arquivo novo entra na verificação sem que ninguém precise acrescentá-lo. (usuário)
- RN-04: Para ser desenhado, cada componente precisa de um exemplo de uso (uma amostra com as propriedades mínimas). Componente oferecido pelo kit sem amostra faz o teste falhar, dizendo o nome do componente, para que ninguém esqueça de dar uma amostra a um componente novo. (usuário; forma da falha: decisão técnica, a confirmar na revisão)
- RN-05: Amostra de um componente que o kit não oferece mais também faz o teste falhar, dizendo o nome, para que amostras velhas não fiquem esquecidas. (decisão técnica, a confirmar na revisão)
- RN-06: O texto desenhado no servidor não pode sair vazio. A exceção são os componentes que, por regra já entregue, só aparecem depois que a página carrega no navegador (hoje o diálogo `Modal` e a ampliação de imagens `Lightbox`): a amostra deles é marcada como "vazio no servidor", e o teste confere que saem vazios mesmo quando marcados como abertos. Assim, um componente que passe a sair vazio por engano não passa despercebido. (issue #16, comportamento já entregue; conferência do vazio: decisão técnica, a confirmar na revisão)
- RN-07: O teste geral não repete o que os testes de cada componente já conferem. Os testes por componente no servidor que já existem continuam como estão e seguem donos do conteúdo esperado (o texto exato, as variantes, o que não pode aparecer). O teste geral só confere que tudo carrega e desenha sem erro e sem sair vazio por engano. (usuário)
- RN-08: O resultado fica descrito na wiki. A wiki é um repositório à parte: o envio só acontece depois do merge, com autorização do usuário. (issue #18 e usuário, como nas issues #15 e #16)
- RN-09: Esta entrega não muda nenhum componente, nenhum estilo nem o que é publicado no pacote, e não adiciona dependência nova. (escopo da issue #18)

## Critérios de aceite

Carregamento sem navegador:

- CA-01: QUANDO o teste geral roda ENTÃO o sistema DEVE rodar num processo sem janela e sem documento do navegador, e conferir isso antes de qualquer verificação. (RN-01)
- CA-02: QUANDO o teste geral roda ENTÃO o sistema DEVE carregar, um por um, todos os arquivos do código do kit, incluindo a entrada principal, a entrada do Markdown, os componentes, o Markdown e o que estiver em subpastas, e passar sem erro no kit de hoje. (RN-01, RN-03)
- CA-03: QUANDO um arquivo do kit usa a janela ou o documento ao ser carregado ENTÃO o sistema DEVE falhar, dizendo qual arquivo e mantendo a mensagem original ("window is not defined" ou "document is not defined"). (RN-01)
- CA-04: QUANDO um arquivo novo é criado no código do kit, mesmo numa pasta ou subpasta nova ENTÃO o sistema DEVE carregá-lo na verificação sem que ninguém o acrescente a uma lista. (RN-03)
- CA-05: QUANDO a procura de arquivos roda ENTÃO o sistema DEVE deixar de fora os arquivos e pastas de teste e as declarações de tipos, e não procurar nas partes que não vão para o pacote (ferramentas de teste, catálogo, build e scripts). (RN-03)

Desenho de cada componente no servidor:

- CA-06: QUANDO o teste geral roda ENTÃO o sistema DEVE desenhar no servidor, a partir da entrada em que é oferecido, cada componente das duas entradas com a sua amostra, sem erro e sem saída vazia, e passar no kit de hoje (16 componentes na entrada principal e o `Markdown` na entrada do Markdown). (RN-02, RN-06)
- CA-07: QUANDO a entrada oferece um componente sem amostra ENTÃO o sistema DEVE falhar, dizendo o nome do componente. (RN-04)
- CA-08: QUANDO existe amostra de um nome que a entrada não oferece ENTÃO o sistema DEVE falhar, dizendo o nome. (RN-05)
- CA-09: QUANDO um componente lança erro ao ser desenhado (por exemplo, por usar a janela) ENTÃO o sistema DEVE falhar, dizendo o nome do componente e a mensagem do erro. (RN-02)
- CA-10: QUANDO um componente sem a marca "vazio no servidor" sai vazio ENTÃO o sistema DEVE falhar, dizendo o nome. (RN-06)
- CA-11: QUANDO um componente marcado como "vazio no servidor" sai com conteúdo ENTÃO o sistema DEVE falhar, dizendo o nome, para que a marca não fique errada. (RN-06)
- CA-12: QUANDO o `Modal` e a `Lightbox` são desenhados com a amostra marcada como aberta ENTÃO o sistema DEVE aceitar a saída vazia. (RN-06)
- CA-13: QUANDO há vários problemas ao mesmo tempo ENTÃO o sistema DEVE listar todos numa única falha, e não parar no primeiro. (RN-03, RN-04)
- CA-14: QUANDO a entrada oferece só tipos (como `IconName` e `IconSize`) ENTÃO o sistema DEVE ignorá-los, porque não são componentes e não pedem amostra. (RN-04)

Sem regressão:

- CA-15: QUANDO a suíte completa roda ENTÃO o sistema DEVE manter todos os testes que já existem passando, sem nenhum deles alterado ou apagado, incluindo os testes por componente no servidor. (RN-07, RN-09)
- CA-16: QUANDO o pacote é gerado ENTÃO o sistema DEVE gerar o mesmo conteúdo de antes, sem as amostras nem as ferramentas de teste. (RN-09)

Wiki:

- CA-17: QUANDO alguém lê a wiki ENTÃO DEVE encontrar que o kit funciona em páginas montadas no servidor e geradas antes da publicação, o que é verificado e como, a regra de que componente novo precisa de amostra, e a exceção do `Modal` e da `Lightbox`. (RN-08)

## Critérios de sucesso

- Os três critérios da issue estão cobertos: os dois primeiros por teste automático, o terceiro por página da wiki que pode ser conferida.
- Um componente novo sem amostra, ou um arquivo novo que usa a janela ao carregar, faz a suíte falhar sem ninguém mudar a verificação.
- Typecheck, suíte completa e build passam ao fim de cada fase, e nenhum teste existente foi alterado.
- O teste geral não deixa a suíte lenta: a suíte de unidade (`npm run test:node`) leva hoje cerca de 9 segundos (545 testes, medido em 2026-12-17). Registre o tempo depois da T3.

## Fora do escopo

- Mudar componentes, estilos ou o pacote publicado: a entrega só prova o que já existe (RN-09). Se o teste geral achar um componente que falha, veja "Dúvidas".
- Desenhar e conferir todas as amostras do catálogo no servidor: o catálogo já é desenhado no servidor quando é gerado e não é a fonte das amostras (ver "Desenho").
- Testar a ativação no navegador depois da página carregar: continua com os testes de cada componente no ambiente que imita o navegador.
- Provar o kit dentro do projeto do portfólio: a prova fica no próprio kit.
- Integração contínua: está em andamento em outra branch (issue #46) e não bloqueia esta.
- Envio (push) da wiki antes do merge e da autorização do usuário.

## Desenho

### Por que não usar o catálogo como fonte das amostras

As amostras do catálogo foram avaliadas e não servem como contrato:

- cobrem só 8 dos 16 componentes da entrada principal (`VisuallyHidden`, `SkipLink`, `ButtonLink`, `CopyButton`, `FallbackImage`, `Modal`, `Lightbox`, `DropdownMenu`), justamente os que já têm teste próprio no servidor, e nenhum do Markdown;
- têm nome de exibição (`copy-button-success`) e não o nome que o kit oferece, e às vezes várias amostras por componente;
- envolvem vários componentes num mesmo trecho e, nos que abrem por cima da página, usam exemplos com estado próprio, o que testaria o exemplo e não o componente;
- importam os componentes pelo arquivo, e não pela entrada pública.

Por isso, as amostras do teste geral ficam num mapa próprio, com o nome que o kit oferece como chave e só as propriedades mínimas, desenhadas a partir da entrada pública.

### Peças e contratos

Tudo em `src/testing/`, que não vai para o pacote e fica fora da procura de arquivos.

1. `findKitModules(sourceFolder: string, ignoredFolders: string[]): string[]`
   - Procura em `src/` e em todas as subpastas os arquivos `.ts` e `.tsx`, sem lista de pastas a incluir. Uma pasta nova (por exemplo, `src/hooks/`) entra sozinha.
   - Deixa de fora as pastas de primeiro nível ignoradas (`testing`, `catalog` e `build`, que não vão para o pacote), qualquer pasta chamada `test`, os arquivos `*.test.ts` e `*.test.tsx` e os `.d.ts`. Os scripts já ficam fora, porque estão fora de `src/`.
   - Com isso entram as duas entradas (`index.ts` e `markdown.ts`), os componentes e as subpastas deles, o Markdown e também os auxiliares de `tokens` e `styles`. Esses são usados só no build, mas carregá-los é barato e não usam a janela.
   - Devolve os caminhos completos em ordem alfabética, sem repetição.
2. `loadModulesOnServer(paths: string[]): Promise<ModuleLoadFailure[]>`
   - Carrega cada caminho sozinho com o `runnerImport` do Vite, o mesmo de `renderOnServer`.
   - Junta cada falha como `{ path, message }`, com a mensagem original, e não para na primeira.
   - Lista vazia quer dizer que tudo carregou.
3. Amostra: `ServerSample = { props: object; emptyOnServer?: true }`, e o mapa `ServerSamples = Record<string, ServerSample>`.
   - Ficam em arquivos `.ts`, com texto simples no lugar de JSX, porque o `node --test` só remove os tipos e não entende JSX.
4. `checkExportsOnServer(entryPath: string, samples: ServerSamples): Promise<string[]>`
   - Carrega a entrada com `runnerImport` e pega o que ela oferece de verdade. Os tipos somem ao carregar, então `IconName` e `IconSize` nunca aparecem.
   - Devolve uma lista de problemas legíveis, em ordem, sem parar no primeiro:
     - `sem amostra: <nome>`
     - `amostra sem exportação: <nome>`
     - `erro ao renderizar <nome>: <mensagem>`
     - `vazio sem a marca de vazio no servidor: <nome>`
     - `marcado como vazio no servidor, mas renderizou conteúdo: <nome>`
   - Desenha com o `renderOnServer` que já existe.
5. Mapas de amostras:
   - `src/testing/serverSamples/kitServerSamples.ts`, para a entrada principal;
   - `src/testing/serverSamples/markdownServerSamples.ts`, para a entrada do Markdown.
   - Cada mapa é conferido também pelo typecheck: as chaves têm de ser exatamente os nomes que a entrada oferece (`satisfies Record<keyof typeof Entrada, ServerSample>`, com `import type * as Entrada`). Assim o typecheck já acusa amostra faltando ou sobrando. A conferência ao rodar continua obrigatória, porque é ela que diz o nome em linguagem clara e pega o que o typecheck não vê.
6. Teste geral `src/testing/test/kitOnServer.test.ts` (`node:test`, sem imitação do navegador):
   - confere que não há janela nem documento;
   - confere que `loadModulesOnServer(findKitModules(src, ["testing", "catalog", "build"]))` devolve lista vazia;
   - confere que `checkExportsOnServer` devolve lista vazia para cada entrada com o seu mapa.
   - Usa `assert.deepEqual(problemas, [])`, para que a falha mostre a lista inteira.

### Divisão com os testes que já existem

| Onde | O que confere |
| --- | --- |
| `src/components/test/*.server.test.ts` (sem mudança) | O texto exato e as variantes de cada componente no servidor: link interno e externo, cópia que não vaza o texto, `Modal` e `Lightbox` vazios abertos e fechados, menu fechado e com ícone. |
| `src/testing/test/renderOnServer.test.ts` (sem mudança) | A ferramenta `renderOnServer`. |
| Teste geral novo | Que cada arquivo carrega sem navegador, que cada componente oferecido tem amostra e desenha sem erro, e que só sai vazio quem está marcado. Não confere o texto exato. |

### Amostras de hoje

Reaproveitam as propriedades dos testes no servidor que já existem e as obrigatórias de cada componente:

- `Badge`, `Button`, `Chip`, `VisuallyHidden`, `SkipLink` (`targetId`), `ButtonLink` (`href`), `CopyButton` (`text`, `successLabel`, `failureLabel`): texto simples como conteúdo.
- `Icon` (`name`), `IconButton` (`icon`, `label`), `Spinner`, `Skeleton`, `TextField` (`label`), `FallbackImage` (`src`, `alt`), `DropdownMenu` (props do teste no servidor).
- `Modal` e `Lightbox`: props do teste no servidor com `open: true` e a marca "vazio no servidor".
- `Markdown`: um texto com título, tabela e bloco de código com linguagem, para passar pelos plugins.

### Componentes do lote B

As issues #15 (lote B: `ChipsSkeleton`, `FilterGroup`, `LoadError`, `RadioChipGroup`, `SearchInput`) e #16 (lote B: `Reveal`, `Section`, `SkeletonSwap`, `StateCard`) estão em outras worktrees. Quando o código delas encontrar o desta branch, num merge em qualquer direção, o teste geral falha de propósito com `sem amostra: <nome>` para cada um, e o typecheck acusa as chaves faltando. É a regra RN-04 funcionando. A T4 cuida disso nesta branch, se os lotes chegarem antes do PR. Quem cuida no caso contrário está em "Dúvidas". O lote B da #15 chegou antes do PR e foi coberto pela T4. O lote B da #16 segue a D2.

## Plano de execução

Um único dev (Marcos). Ele executa uma tarefa por vez, mesmo nas marcadas com `[P]`: a marca só diz que a ordem entre elas pode mudar. Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`). Cada tarefa vira um commit atômico (`Test :test_tube: [#18] ...` para as ferramentas e o teste geral, `Docs :bulb: [#18] ...` para a wiki), com o teste escrito primeiro e visto falhando pelo motivo certo. Comentários em código são proibidos.

Não há linter, formatador nem CI no projeto. O typecheck é rápido (menos de 1 segundo, medido em 2026-12-17) e fica no gate de cada tarefa.

- Fase 1 (paralelo): T1 [P] T2 [P]
- Gate de fase: `npx tsc`, `npm test` e `npm run build`.
- Fase 2 (sequencial): T3
- Gate de fase: `npx tsc`, `npm test` e `npm run build`. O reviewer pode começar aqui.
- Fase 3 (só se os lotes B tiverem chegado à `main` antes do PR desta branch): T4
- Gate de fase: `npx tsc`, `npm test` e `npm run build`.
- Fase 4 (wiki, depois da revisão): T5
- Gate de fase: releitura da página e `git show --stat HEAD` no clone da wiki.

**Trabalho em paralelo com os lotes B das issues #15 e #16.** Nenhuma tarefa desta branch mexe nos arquivos deles. Antes de abrir o PR, atualize a branch com a `main` (mesclagem, em worktree própria se houver outro agente na pasta). Se a `main` já tiver algum lote B, faça a T4 e rode o gate de fase de novo.

## Tarefas

### T1 [P] Procura de arquivos e carregamento sem navegador

- **O quê:** criar a procura automática dos arquivos de componentes e do Markdown e o carregamento de cada um num processo sem navegador, juntando as falhas.
- **Onde:** `src/testing/findKitModules.ts`, `src/testing/loadModulesOnServer.ts`, `src/testing/ModuleLoadFailure.ts`, `src/testing/test/findKitModules.test.ts` e `src/testing/test/loadModulesOnServer.test.ts` (`node:test`).
- **Dev:** Marcos
- **Depende de:** nada
- **Reaproveita:** `runnerImport` e a técnica de sondas em pasta temporária (`mkdtempSync` em `tmpdir()`, apagada no `after`) de `src/testing/test/renderOnServer.test.ts`.
- **Atende:** RN-01, RN-03; CA-03, CA-04, CA-05
- **Pronto quando:**
  - Com sondas numa pasta temporária, nunca em `src/`: acha arquivos numa pasta nova de primeiro nível e em subpasta nova, deixa de fora as pastas ignoradas que recebeu, pasta `test` em qualquer nível, `*.test.ts(x)` e `.d.ts`, e devolve em ordem alfabética.
  - Uma sonda que lê `window` ao carregar gera falha com o caminho dela e a mensagem `window is not defined`. Outra que lê `document` gera `document is not defined`. Duas sondas com problema geram duas falhas. Sondas sem problema geram lista vazia.
  - Gate verde.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "aponta o arquivo que usa a janela ao ser carregado" (a função ainda não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** economico
- **Status:** feita (commit ab76e55; vermelho primeiro: ERR_MODULE_NOT_FOUND, porque findKitModules e loadModulesOnServer ainda não existiam; gate verde ao fim da fase: tsc ok, npm test com 565 testes node:test e 576 vitest e 0 falhas, build ok, test:node em cerca de 5 s (antes cerca de 9 s); a contagem é do conjunto, não por tarefa)

### T2 [P] Conferência das amostras e do desenho no servidor

- **O quê:** criar a conferência que compara o que uma entrada oferece com o mapa de amostras e desenha cada componente no servidor, devolvendo a lista de problemas.
- **Onde:** `src/testing/ServerSample.ts`, `src/testing/checkExportsOnServer.ts` e `src/testing/test/checkExportsOnServer.test.ts` (`node:test`).
- **Dev:** Marcos
- **Depende de:** nada
- **Reaproveita:** `src/testing/renderOnServer.ts` (sem mudança) e a técnica de sondas de `renderOnServer.test.ts`.
- **Atende:** RN-02, RN-04, RN-05, RN-06; CA-07 a CA-11, CA-13, CA-14
- **Pronto quando:**
  - Com uma sonda de entrada em pasta temporária, que oferece componentes de mentira e um tipo:
    - componente sem amostra gera `sem amostra: <nome>`;
    - amostra a mais gera `amostra sem exportação: <nome>`;
    - componente que lê `window` ao desenhar gera `erro ao renderizar <nome>: ...window is not defined`;
    - componente que devolve nada, sem a marca, gera o problema de vazio;
    - componente com a marca que desenha conteúdo gera o problema de marca errada;
    - componente marcado que sai vazio não gera problema;
    - tudo certo gera lista vazia;
    - vários problemas saem todos juntos.
  - O tipo oferecido pela sonda não pede amostra.
  - Gate verde.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "aponta o componente oferecido sem amostra" (a função ainda não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit 0158d4a; vermelho primeiro: ERR_MODULE_NOT_FOUND, porque checkExportsOnServer ainda não existia; gate verde ao fim da fase: tsc ok, npm test com 565 testes node:test e 576 vitest e 0 falhas, build ok, test:node em cerca de 5 s (antes cerca de 9 s); a contagem é do conjunto, não por tarefa)

### T3 Amostras do kit e teste geral

- **O quê:** criar os mapas de amostras das duas entradas e o teste geral que aplica a T1 e a T2 ao kit de verdade.
- **Onde:** `src/testing/serverSamples/kitServerSamples.ts`, `src/testing/serverSamples/markdownServerSamples.ts` e `src/testing/test/kitOnServer.test.ts` (`node:test`).
- **Dev:** Marcos
- **Depende de:** T1 e T2
- **Reaproveita:** as propriedades dos testes `src/components/test/*.server.test.ts` (só leitura, sem mudá-los) e as amostras do Markdown em `src/markdown/test/Markdown.test.tsx` como referência.
- **Atende:** RN-01 a RN-07, RN-09; CA-01, CA-02, CA-06, CA-12, CA-15, CA-16
- **Pronto quando:**
  - O teste confere a falta de janela e de documento, carrega todos os arquivos achados em `src/` fora de `testing`, `catalog`, `build` e das pastas de teste (as duas entradas incluídas), e confere as duas entradas com os seus mapas, tudo sem problema.
  - Os mapas têm as chaves conferidas pelo typecheck contra o que cada entrada oferece. Sem a amostra de um componente, `npx tsc` falha e o teste falha com `sem amostra: <nome>`. Confira isso à mão, tirando uma amostra e pondo de volta antes do commit.
  - `Modal` e `Lightbox` usam `open: true` com a marca "vazio no servidor". Nenhum outro componente leva a marca.
  - Nenhum teste existente foi alterado. O build gera o mesmo conteúdo (o teste do conteúdo do pacote continua passando).
  - O tempo de `npm run test:node` antes e depois está registrado no relatório da tarefa.
  - Gate verde.
- **Teste:** integração (`node:test`). Deve falhar primeiro: o teste geral com os mapas vazios, falhando com `sem amostra: ...` para cada componente. Depois, as amostras fazem o teste passar.
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit 2365135; desvio de TDD: os mapas de amostras foram escritos antes de ver o teste geral falhar. A prova veio depois: sem a amostra do Chip, o tsc falhou com "Property 'Chip' is missing" e o teste com "sem amostra: Chip"; com a amostra de volta, ficou verde. Nenhum componente falhou no servidor, então a D1 não foi acionada; gate verde ao fim da fase: tsc ok, npm test com 565 testes node:test e 576 vitest e 0 falhas, build ok, test:node em cerca de 5 s (antes cerca de 9 s); a contagem é do conjunto, não por tarefa)

### T4 Amostras dos componentes do lote B (condicional)

- **O quê:** dar amostra aos componentes dos lotes B das issues #15 e #16 que chegarem a esta branch pela `main`.
- **Onde:** `src/testing/serverSamples/kitServerSamples.ts` (só linhas acrescentadas).
- **Dev:** Marcos
- **Depende de:** T3 e a mesclagem da `main` com algum lote B nesta branch
- **Reaproveita:** as propriedades dos testes no servidor que os lotes B trazem (por exemplo, os de `Reveal`, `Section`, `SkeletonSwap` e `StateCard`), sem mudá-los.
- **Atende:** RN-03, RN-04, RN-06; CA-06, CA-07
- **Pronto quando:**
  - Logo depois da mesclagem, o teste geral falha com `sem amostra: <nome>` para cada componente novo. Esse é o teste que falha primeiro.
  - Com as amostras, passa. Componente novo que só aparece depois de carregar no navegador recebe a marca "vazio no servidor" só se o teste no servidor dele já provar que sai vazio. Caso contrário, vira dúvida para a orchestrator.
  - Se algum componente novo falhar ao carregar ou ao desenhar no servidor, a tarefa para e o caso volta para a orchestrator, sem mexer no componente.
  - Gate verde.
- **Teste:** integração, o teste geral da T3.
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** economico
- **Status:** feita (commit 16463c5, depois da mesclagem 6174637, que trouxe da `main` o lote B da #15 (PR #51). Vermelho primeiro: o tsc falhou com TS2739, porque faltavam as chaves, e o teste geral falhou com "sem amostra" para ChipsSkeleton, FilterGroup, LoadError, RadioChipGroup e SearchInput. Com as cinco amostras, ficou verde. Nenhuma precisou da marca de vazio no servidor, e nenhum componente falhou no servidor. Gate verde: tsc ok, npm test com 637 testes node:test e 717 vitest e 0 falhas, build ok, catalog ok. Antes estava marcada como dispensada)

### T5 Wiki: renderização no servidor

- **O quê:** descrever na wiki que o kit funciona em páginas montadas no servidor e geradas antes da publicação, e como isso é verificado.
- **Onde:** no clone `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`), numa seção nova "Renderização no servidor" em `Desenvolvimento.md` (página a confirmar em "Dúvidas").
- **Dev:** Marcos
- **Depende de:** T3 (e T4, se ela se aplicar) e a revisão
- **Reaproveita:** o tom e o roteiro das seções que já existem em `Desenvolvimento.md`.
- **Atende:** RN-08; CA-17
- **Pronto quando:**
  - A seção diz, em linguagem simples, que nenhum componente usa a janela ou o documento ao carregar, que cada componente oferecido é desenhado no servidor por um teste automático, que componente novo precisa de amostra ou o teste falha, e que o `Modal` e a `Lightbox` saem vazios no servidor e só aparecem no navegador.
  - Antes de editar, `git pull --rebase` no clone (outra worktree, a da issue #21, também mexe na wiki). Commit local com caminhos explícitos, `git commit -m "Docs :bulb: [#18] ..." -- <arquivos>`, sem push.
  - `git show --stat HEAD` no clone mostra só os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura da seção e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** feita (commit local 4fe5e33 no clone da wiki, sem push; releitura feita. Escrita antes da revisão, e não depois como previa o plano. O envio fica para depois do merge)

## Revisão

- Revisão do Fábio: aprovada, sem achado que bloqueia.
- S1 (aceita): o teste não provava a ordem alfabética da procura de arquivos, porque tirar a ordenação não fazia nenhum teste falhar. Virou um teste novo no commit 31bd74e. O vermelho foi provado tirando a ordenação.
- A wiki (T5, commit local 4fe5e33 no clone, sem push) foi escrita antes da revisão.

## Dúvidas

Para a PO:

- Nenhuma.

Para o usuário:

- D1: Se o teste geral achar um componente que falha ao carregar ou ao desenhar no servidor (hoje não se espera nenhum), corrigimos nesta branch ou abrimos uma issue de bug à parte e deixamos o teste esperando a correção?
  - Resposta do usuário: corrige-se nesta branch, com TDD.
- D2: Lotes B das issues #15 e #16. Se esta branch for para a `main` antes deles, quem dá as amostras dos componentes deles? A proposta é que cada branch de lote B dê as suas ao se atualizar com a `main`, porque o teste dela falha até isso ser feito. Se eles chegarem antes, a T4 cuida disso aqui. Confirma?
  - Resposta do usuário: confirmado. Cada lote B dá as suas amostras; se os lotes chegarem antes, a T4 cuida disso aqui. Aplicado: o lote B da #15 chegou antes e foi coberto pela T4.
- D3: A wiki fica numa seção nova de "Desenvolvimento" ou numa página própria ("Renderização no servidor") com link no menu lateral?
  - Resposta do usuário: seção nova em "Desenvolvimento".
- D4: Confirma as decisões técnicas marcadas "a confirmar na revisão"? São elas: a falha por amostra sobrando (RN-05), a conferência de saída vazia com a marca de exceção (RN-06) e a conferência das amostras também pelo typecheck.
  - Resposta do usuário: decisões técnicas confirmadas.
