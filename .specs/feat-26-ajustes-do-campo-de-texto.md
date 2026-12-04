# Ajustes pequenos de comportamento do campo de texto

> Status: em-andamento
> Tipo: funcionalidade
> Tamanho: media
> Branch: feat/26-ajustes-do-campo-de-texto
> Criada em: 2026-12-04

Issue: #26

## Objetivo

Resolver três pontos pequenos do campo de texto, cada um com a decisão registrada:

1. Pedir zero linhas na área de texto de várias linhas faz o navegador mostrar 2 linhas, porque zero não é um valor válido para ele. Decisão: corrigir, com mínimo de 1 linha.
2. A referência ao campo, que permite a quem usa o kit chegar ao elemento do campo (por exemplo, para focar), só aceita o formato de objeto e não o formato de função, que o React também oferece. Decisão: corrigir, aceitando os dois formatos.
3. Marcar o campo como obrigatório mostra o asterisco e avisa o leitor de tela, mas não liga a validação própria do navegador. Decisão: manter como está e explicar na página do campo na wiki.

## Regras

- RN-01: O número de linhas da área de texto tem mínimo de 1. Um valor menor que 1 vira 1. (usuário)
- RN-02: Sem número de linhas informado, a área de texto continua com 4 linhas. (usuário)
- RN-03: Um número de linhas com casas decimais usa só a parte inteira (2,5 vira 2), e depois vale a RN-01 (0,5 vira 1). O 1 vem do mínimo da RN-01, e não de arredondar para cima. É o mesmo que o navegador já faz hoje com decimais. (proposta desta especificação, a pedido do usuário; confirmada pelo product-owner, Rika)
- RN-04: Um número de linhas que não é um número de verdade (valor inválido ou infinito) usa o padrão de 4 linhas. (proposta desta especificação, a pedido do usuário; confirmada pelo product-owner, Rika)
- RN-05: A referência ao campo aceita os dois formatos do React: objeto e função. Em ambos, ela aponta para o campo de uma linha ou para a área de texto, conforme o que estiver na tela. (usuário)
- RN-06: Quando a referência é uma função, ela recebe o campo quando ele aparece e é avisada quando ele sai da tela, como acontece com a referência comum do React, inclusive quando a função devolve uma rotina de limpeza. (usuário, pelo comportamento padrão do React)
- RN-07: A regra interna de focar o campo quando o erro aparece continua funcionando em qualquer formato de referência, ou sem referência. (usuário)
- RN-08: O campo obrigatório continua mostrando o asterisco e avisando o leitor de tela, sem ligar a validação própria do navegador. A validação do formulário é responsabilidade de quem usa o kit. (usuário)
- RN-09: A página do campo na wiki registra os três pontos, com a decisão de cada um: número de linhas corrigido, referência por função corrigida e obrigatório mantido de propósito. (issue #26)

## Critérios de aceite

Número de linhas:

- CA-01: QUANDO a área de texto recebe zero linhas ENTÃO o sistema DEVE mostrá-la com 1 linha. (RN-01)
- CA-02: QUANDO a área de texto recebe um número negativo de linhas ENTÃO o sistema DEVE mostrá-la com 1 linha. (RN-01)
- CA-03: QUANDO a área de texto recebe 1 linha ENTÃO o sistema DEVE mostrá-la com 1 linha. (RN-01)
- CA-04: QUANDO a área de texto recebe um número decimal de linhas (por exemplo 2,5) ENTÃO o sistema DEVE usar a parte inteira (2). (RN-03)
- CA-05: QUANDO a área de texto recebe um decimal entre 0 e 1 (por exemplo 0,5) ENTÃO o sistema DEVE mostrá-la com 1 linha. (RN-01, RN-03)
- CA-06: QUANDO a área de texto recebe um valor que não é número de verdade ou é infinito ENTÃO o sistema DEVE mostrá-la com 4 linhas. (RN-04)
- CA-07: QUANDO a área de texto não recebe número de linhas ENTÃO o sistema DEVE continuar com 4 linhas, e QUANDO recebe um número inteiro válido (por exemplo 6) ENTÃO DEVE usar esse número, como hoje. (RN-02)
- CA-08: QUANDO o campo é de uma linha ENTÃO o sistema DEVE continuar sem número de linhas, mesmo que um número seja informado. (RN-01)
- CA-09: QUANDO o número de linhas é válido ENTÃO a área de texto DEVE aparecer igual a antes, tanto em tela de computador quanto em celular; só os valores inválidos mudam de aparência. (RN-01, RN-02)

Referência ao campo:

- CA-10: QUANDO a referência é uma função ENTÃO o sistema DEVE chamá-la com o campo de uma linha ao aparecer na tela. (RN-05)
- CA-11: QUANDO a referência é uma função e o campo troca de uma linha para várias linhas ENTÃO o sistema DEVE chamá-la com a nova área de texto. (RN-05)
- CA-12: QUANDO a referência é uma função e o campo sai da tela ENTÃO o sistema DEVE avisá-la (chamando-a sem campo ou executando a rotina de limpeza que ela devolveu). (RN-06)
- CA-13: QUANDO a referência é um objeto ENTÃO o sistema DEVE continuar apontando para o campo, inclusive na troca de uma linha para várias, como hoje. (RN-05)
- CA-14: QUANDO a referência é uma função e a opção de focar no erro está ligada ENTÃO o sistema DEVE focar o campo quando o erro passa de vazio para preenchido, como faz sem referência. (RN-07)
- CA-15: QUANDO quem usa o kit passa uma referência de objeto ou de função, feita para o campo de uma linha, para a área de texto ou para os dois, ou nenhuma referência ENTÃO o projeto dele DEVE continuar sem erro de tipos. (RN-05)

Obrigatório:

- CA-16: QUANDO o campo é obrigatório ENTÃO o sistema DEVE continuar mostrando o asterisco e avisando o leitor de tela, sem ligar a validação própria do navegador, como hoje. (RN-08)

Wiki:

- CA-17: QUANDO alguém lê a página do campo na wiki ENTÃO DEVE encontrar o mínimo de 1 linha e o tratamento dos valores inválidos, os dois formatos aceitos de referência e a explicação de que o obrigatório não liga a validação do navegador, cada um com a decisão registrada. (RN-09)

## Critérios de sucesso

- Os três pontos da issue têm decisão registrada na especificação e na wiki.
- Os dois pontos corrigidos têm teste escrito antes da correção, visto falhando pelo motivo certo.
- O ponto mantido está explicado na página do campo na wiki.
- Typecheck, suíte completa e build passam ao fim da fase, e nenhum teste existente foi alterado.

## Fora do escopo

- A borda do campo com erro: a issue #25 mexe nela depois.
- Ligar a validação própria do navegador no campo obrigatório: decisão do usuário de manter como está.
- Limite máximo de linhas: não foi pedido.
- Outros componentes do kit.

## Plano de execução

T1 e T2 mexem no mesmo componente e no mesmo arquivo de teste, por isso não rodam ao mesmo tempo: o stage é compartilhado e um commit levaria o trabalho do outro. T2 só começa depois do commit de T1. T3 é em outro repositório (o clone da wiki) e só depende do conteúdo final das regras; como a wiki deve descrever o que foi entregue, ela começa depois do commit de T2. Nenhuma tarefa toca em conteúdo sincronizado. Cada tarefa de código vira um único commit com teste e correção juntos (`Feat :sparkles: [#26] ...` ou `Fix :bug: [#26] ...`): o teste é escrito primeiro e visto falhando antes da correção.

- Fase 1 (sequencial): T1 → T2 → T3
- Fase 2: T4 (gate de fase)
- Gate de fase: `npm run typecheck`, `npm test` (suíte completa: testes Node e Vitest) e `npm run build`, rodados uma vez ao fim da fase e antes do reviewer.

O projeto não tem linter nem formatador configurados e não tem CI em `.github/workflows`. A checagem de tipos é rápida e fica no gate de cada tarefa de código.

## Tarefas

### T1 Número de linhas da área de texto com mínimo de 1

- **O quê:** normalizar o número de linhas da área de texto: não finito vira 4, decimal usa a parte inteira e menor que 1 vira 1.
- **Onde:** `src/components/TextField.tsx` e `src/components/test/TextField.test.tsx`.
- **Dev:** Enzo
- **Depende de:** nada
- **Reaproveita:** a constante `DEFAULT_ROWS` e o teste existente "mostra a área de texto com 4 linhas por padrão e com o número de linhas pedido" como modelo (`rerender` e `getAttribute("rows")`).
- **Atende:** RN-01 a RN-04; CA-01 a CA-09
- **Pronto quando:**
  - Testes novos cobrem `rows` 0, -3, 1, 2.5, 0.5, `NaN` e `Infinity` (esperando "1", "1", "1", "2", "1", "4" e "4") e o campo de uma linha com `rows` informado continua sem o atributo `rows`.
  - O mínimo de 1 vira uma constante com nome, ao lado de `DEFAULT_ROWS`.
  - Os testes existentes do arquivo passam sem alteração.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library). Deve falhar primeiro: "área de texto com zero linhas mostra 1 linha" (hoje o atributo sai como "0").
- **Gate:** `npm run typecheck` e `npx vitest run src/components/test/TextField.test.tsx`. Lint e formatação não se aplicam.
- **Modelo:** economico
- **Status:** feita (commit a3e0af5; revisão do Fábio pendente).
  - Vermelho visto antes em "com 0 linhas a área de texto mostra 1" e nos casos -3, 0,5 e 2,5 (veio "2.5"), NaN e infinito (veio vazio).
  - Mínimo de 1, decimal pela parte inteira, valor inválido e infinito viram 4.
  - Campo de uma linha sem número de linhas: teste que nasce verde. O padrão de 4 linhas não mudou.

### T2 Referência ao campo aceita objeto e função

- **O quê:** trocar o tipo de `inputRef` para `Ref<FieldElement>` do React e fazer `setFieldRef` repassar o elemento ao consumidor nos dois formatos, respeitando a rotina de limpeza do React 19.
- **Onde:** `src/components/TextField.tsx` e `src/components/test/TextField.test.tsx`.
- **Dev:** Enzo
- **Depende de:** T1 (mesmos arquivos; começa só depois do commit de T1)
- **Reaproveita:** o `setFieldRef` atual, o `fieldRef` interno usado pelo `useFocusOnError`, o teste "entrega o campo de uma e de várias linhas pela referência" como modelo e o bloco de `expectTypeOf` já existente no arquivo de teste.
- **Atende:** RN-05 a RN-07; CA-10 a CA-15
- **Pronto quando:**
  - Com função: ela é chamada com o elemento ao montar. Se devolver uma rotina de limpeza, `setFieldRef` devolve uma limpeza própria que zera o `fieldRef` interno e chama a do consumidor; se não devolver, a função é chamada com `null` quando o campo sai da tela.
  - Com objeto e com `null`/ausente, o comportamento é o de hoje.
  - Testes de execução: função recebe o `input`, recebe a `textarea` na troca para várias linhas, é avisada ao desmontar (nos dois casos, com e sem rotina de limpeza), e o foco no erro funciona com referência por função.
  - Checagens de tipo no bloco de `expectTypeOf`: aceitam objeto de `createRef<HTMLInputElement>()`, objeto de `createRef<HTMLInputElement | HTMLTextAreaElement>()`, função tipada só para `HTMLInputElement | null` e `null`. Rodam pelo `tsc`, então fazem parte do typecheck do gate.
  - O teste existente de referência por objeto passa sem alteração.
  - Se a correção ficar maior que isso (por exemplo, exigir mudar o `useFocusOnError`), o dev para e avisa a orchestrator em vez de seguir.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library) e de tipos. Deve falhar primeiro: "entrega o campo pela referência em forma de função" (hoje a função nunca é chamada e o typecheck recusa a propriedade).
- **Gate:** `npm run typecheck` e `npx vitest run src/components/test/TextField.test.tsx`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** feita (commit 725cc38; revisão do Fábio pendente).
  - Vermelho visto antes em "entrega o campo pela referência em forma de função...", "avisa a referência ... quando o campo sai da tela" e "executa a rotina de limpeza...".
  - A referência do campo passou a aceitar objeto e função (`Ref<FieldElement>`). O `useFocusOnError` não foi tocado e nenhum teste existente foi alterado.

### T3 Página do campo na wiki com as três decisões

- **O quê:** atualizar a página do campo de texto na wiki com o mínimo de linhas, os dois formatos de referência e a explicação do obrigatório, registrando a decisão de cada ponto.
- **Onde:** `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-TextField.md` (só esse arquivo; linhas da tabela de `rows`, `required` e `inputRef`, e a seção de Acessibilidade, que cita o asterisco).
- **Dev:** Enzo
- **Depende de:** T2 (a wiki descreve o que foi entregue)
- **Reaproveita:** a tabela de propriedades e as seções existentes da página.
- **Atende:** RN-08, RN-09; CA-16, CA-17
- **Pronto quando:**
  - `rows`: diz o padrão de 4, o mínimo de 1 e como decimais e valores inválidos são tratados.
  - `inputRef`: diz que aceita objeto ou função, apontando para o `input` ou a `textarea`.
  - `required`: diz que mostra o asterisco e marca o campo para o leitor de tela, mas não liga a validação do navegador, e que validar é responsabilidade de quem usa o kit.
  - A página registra a decisão de cada ponto (corrigido, corrigido, mantido de propósito).
  - Antes de editar, `git pull --rebase` no clone (outros agentes editam o clone). Commit local só do arquivo, `git commit -m "Docs :bulb: [#26] ..." -- Componente-TextField.md`, sem push.
  - `git show --stat HEAD` no clone mostra só `Componente-TextField.md`.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura da página conferindo os três pontos e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** feita (commit local 0d042ae no clone da wiki, sem push: `Componente-TextField.md`, seção "Decisões de comportamento"; revisão do Fábio pendente).

### T4 Gate de fase

- **O quê:** rodar as checagens completas do projeto depois de T1, T2 e T3, antes do reviewer.
- **Onde:** worktree da tarefa.
- **Dev:** Enzo
- **Depende de:** T1, T2 e T3
- **Reaproveita:** os comandos do `package.json`.
- **Atende:** critérios de sucesso
- **Pronto quando:** `npm run typecheck`, `npm test` (Node e Vitest) e `npm run build` passam, com a contagem de testes registrada.
- **Teste:** nenhum novo.
- **Gate:** `npm run typecheck`, `npm test` e `npm run build`.
- **Modelo:** economico
- **Status:** feita (typecheck ok, 238 Vitest e 313 node:test passando, build ok; revisão do Fábio pendente).

## Dúvidas

Product-owner:

- **Respondida (Rika):** um número de linhas que não é número de verdade (inválido ou infinito) usa o padrão de 4 linhas (RN-04).
- **Respondida (Rika):** decimais usam só a parte inteira (RN-03); 0,5 vira 1 por causa do mínimo, e não por arredondar para cima.

Usuário:

- Nenhuma.
