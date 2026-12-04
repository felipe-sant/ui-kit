# Texto só com espaços é tratado como preenchido no esqueleto de carregamento, no botão de ícone e no selo

> Status: em-andamento
> Tipo: bug
> Tamanho: media
> Branch: fix/28-texto-so-com-espacos-em-outros-componentes
> Criada em: 2026-12-04

Issue: #28

## Comportamento observado

- No esqueleto de carregamento, um texto de aviso formado só por espaços (por exemplo, dois espaços) cria uma região de status para leitor de tela com um texto escondido que não diz nada.
- No botão de ícone, um rótulo formado só por espaços vira o nome do botão para leitor de tela. O botão fica, na prática, sem nome.
- No selo, um rótulo formado só por espaços mostra o selo com o ponto colorido e nenhum texto visível.

## Comportamento esperado

Vale a regra da issue #23: texto só com espaços vale como vazio, e texto real com espaços nas pontas é mostrado como veio.

- No esqueleto de carregamento, um aviso só com espaços se comporta como sem aviso: não há região de status nem texto escondido.
- No botão de ícone, um rótulo só com espaços se comporta exatamente como o rótulo vazio se comporta hoje: a verificação de acessibilidade acusa o botão sem nome. Não há mudança no componente.
- No selo, um rótulo só com espaços se comporta exatamente como o rótulo vazio se comporta hoje: o selo aparece com o ponto e sem texto. Não há mudança no componente. Confirmado pelo usuário (U-01).

## Regras

- RN-01: Um texto formado só por espaços em branco (espaço, tabulação, quebra de linha ou a mistura deles) vale como vazio. (issue #23, estendida pela issue #28)
- RN-02: Um texto com conteúdo real e espaços ao redor continua valendo como preenchido e é mostrado como veio. (product-owner, resposta na issue #23)
- RN-03: No esqueleto de carregamento, um aviso vazio pela RN-01 é tratado como ausência de aviso. (product-owner, decisão da issue #9 de que aviso vazio conta como ausente, estendida pela RN-01)
- RN-04: No botão de ícone, um rótulo vazio pela RN-01 tem o mesmo resultado que o rótulo vazio: o componente não se defende, e a verificação de acessibilidade acusa o botão sem nome. (product-owner, resposta P-01 desta issue)
- RN-05: No selo, um rótulo vazio pela RN-01 tem o mesmo resultado que o rótulo vazio: o componente não se defende e o selo aparece sem texto. (product-owner, resposta P-02 desta issue, confirmada pelo usuário na U-01)

Nota sobre a decisão da issue #9: a decisão do product-owner de que botão, botão de ícone, selo e etiqueta não se defendem de texto obrigatório vazio (resposta P-03 da issue #9) continua valendo e não é revogada. Esta issue, mais recente e pedida pelo usuário, só estende a regra da #23 ("só espaços conta como vazio"). Por isso, no botão de ícone e no selo, só espaços passa a ter, de forma garantida por teste, o mesmo resultado que o vazio.

## Impacto

Quem usa leitor de tela ouve um status sem conteúdo no esqueleto de carregamento. No botão de ícone e no selo, o resultado com só espaços já é o mesmo do vazio, mas não estava garantido por teste.

## Como reproduzir

1. Mostre o esqueleto de carregamento com texto de aviso formado por dois espaços.
2. Observe que surge uma região de status para leitor de tela, com texto escondido vazio.
3. Mostre o botão de ícone com o ícone de fechar e rótulo formado por dois espaços.
4. Observe que o leitor de tela não tem um nome para anunciar o botão, como acontece com o rótulo vazio.
5. Mostre o selo com rótulo formado por dois espaços.
6. Observe que aparece o selo com o ponto colorido e nenhum texto, como acontece com o rótulo vazio.

## Evidência

Leitura do código atual (base main, commit 38f244a):

- O esqueleto de carregamento cria a região de status sempre que o texto de aviso existe e não é a string vazia. Dois espaços passam nessa conferência.
- O botão de ícone usa o rótulo como nome acessível sem nenhuma conferência, por decisão da issue #9.
- O selo mostra o rótulo sem nenhuma conferência, por decisão da issue #9.
- O indicador de carregamento e o campo de texto já foram corrigidos na issue #23 e conferem o texto desconsiderando espaços em branco. São o modelo para o esqueleto.
- Os testes atuais já cobrem a string vazia nos três componentes: o esqueleto sem região de status com aviso vazio; o selo que aparece com rótulo vazio, "sem se defender"; e o botão de ícone com rótulo vazio, que a verificação de acessibilidade acusa como botão sem nome. Nenhum teste cobre texto só com espaços.

## Causa suspeita

Hipótese: no esqueleto de carregamento, a conferência de "tem texto" olha só se o valor existe e não é vazio, sem desconsiderar espaços. No botão de ícone e no selo não há defeito de código: não há conferência por decisão, e falta só o teste que garante o resultado com espaços.

## Critérios de aceite

Esqueleto de carregamento:

- CA-01: QUANDO o esqueleto recebe um aviso formado só por espaços ENTÃO o sistema DEVE se comportar como sem aviso: sem região de status e sem texto escondido. (RN-01, RN-03) Este teste falha antes da correção.
- CA-02: QUANDO o aviso é formado só por tabulações e quebras de linha (com ou sem espaços) ENTÃO o sistema DEVE se comportar como no CA-01. (RN-01, RN-03)
- CA-03: QUANDO o aviso tem texto real com espaços ao redor ENTÃO o sistema DEVE criar a região de status com o texto exatamente como veio. (RN-02, RN-03)

Botão de ícone:

- CA-04: QUANDO o botão de ícone recebe um rótulo formado só por espaços ENTÃO o resultado DEVE ser o mesmo que com o rótulo vazio: a verificação de acessibilidade acusa botão sem nome. (RN-01, RN-04) Provado por teste; o comportamento já é esse hoje, então o teste não falha antes.
- CA-05: QUANDO o rótulo é formado só por tabulações e quebras de linha ENTÃO o resultado DEVE ser o mesmo do CA-04. (RN-01, RN-04)
- CA-06: QUANDO o rótulo tem texto real com espaços ao redor ENTÃO o botão DEVE ter esse rótulo, como veio, como nome acessível. (RN-02)

Selo (confirmado pelo usuário na U-01):

- CA-07: QUANDO o selo recebe um rótulo formado só por espaços ENTÃO o resultado DEVE ser o mesmo que com o rótulo vazio: o selo aparece com o ponto e sem texto visível. (RN-01, RN-05) Provado por teste; o comportamento já é esse hoje, então o teste não falha antes.
- CA-08: QUANDO o rótulo tem texto real com espaços ao redor ENTÃO o selo DEVE aparecer com o ponto e o texto como veio. (RN-02)

O que já funcionava:

- CA-09: QUANDO a suíte completa roda ENTÃO todos os testes que já existiam dos três componentes DEVEM continuar passando sem alteração, incluindo o do selo com rótulo vazio e o do botão de ícone com rótulo vazio. (RN-01 a RN-05)
- CA-10: QUANDO os três componentes recebem textos reais (aviso, rótulo do botão e rótulo do selo, nos três tons) ENTÃO a aparência e o que o leitor de tela anuncia DEVEM ficar iguais aos de hoje. (RN-02)

## Fora do escopo

- A dica do campo de texto: já resolvida na issue #23.
- Qualquer outro componente, incluindo botão e etiqueta: ficam fora por decisão da orchestrator. Ver "Achados fora do escopo".
- Mudar a decisão da issue #9 de que botão de ícone e selo não se defendem de rótulo vazio: continua valendo (decisão do product-owner).
- Mudar o texto mostrado quando há conteúdo real com espaços ao redor (por exemplo, tirar esses espaços): a correção só decide se o texto conta como vazio (decisão do product-owner na issue #23).
- Recusar rótulo só de espaços pela checagem de tipos: os tipos não distinguem um texto só de espaços de um texto real.
- Mudança visual ou de estilo com textos reais.

## Achados fora do escopo

Sem tarefa nesta especificação:

- Botão e etiqueta recebem conteúdo livre, não só texto. Um conteúdo formado só por espaços aparece como um botão sem nome ou uma etiqueta vazia, o mesmo resultado do conteúdo vazio. Os dois seguem a decisão da issue #9 de não se defender de texto vazio.

## Plano de execução

As três tarefas mexem em componentes e arquivos de teste diferentes e não dependem uma da outra, então podem rodar ao mesmo tempo. Nenhuma toca em conteúdo sincronizado. Só a T1 muda código de componente; ela faz a conferência dentro do próprio componente, como o indicador de carregamento faz, sem função compartilhada.

Teste vermelho: só a T1 tem teste visto falhando antes da correção. Na T2 e na T3 o comportamento já é o esperado, então os testes novos passam desde o início e só fixam o comportamento. Assim, o "um teste por componente visto falhar" pedido na issue se cumpre só na T1 (aceito pelo usuário, ver U-02).

- T1: um commit com teste e correção juntos, `Fix :bug: [#28] ...`, pode começar já.
- T2: um commit só de teste, `Test :test_tube: [#28] ...`, pode começar já.
- T3: um commit só de teste, `Test :test_tube: [#28] ...`, pode começar já (U-01 respondida).

- Fase 1 (paralelo): T1 [P] T2 [P] T3 [P]
- Gate de fase: `npm run build`, `npm test` (suíte completa: testes Node e Vitest) e `npm run typecheck`, rodados uma vez ao fim da fase e antes do reviewer.

O projeto não tem linter nem formatador configurados e não tem CI (conferido na issue #23). A checagem de tipos é rápida e fica no gate de cada tarefa.

## Tarefas

### T1 [P] Aviso só com espaços conta como ausente no esqueleto de carregamento

- **O quê:** fazer o esqueleto de carregamento tratar o aviso formado só por espaços em branco como sem aviso.
- **Onde:** `src/components/Skeleton.tsx` e `src/components/test/Skeleton.test.tsx`.
- **Dev:** dev-frontend
- **Depende de:** nada
- **Reaproveita:** a conferência do rótulo em `src/components/Spinner.tsx` (`label !== undefined && label.trim() !== ""`) como modelo; o teste existente "não cria região de status quando o aviso é vazio" como modelo das asserções.
- **Atende:** RN-01, RN-02, RN-03; CA-01, CA-02, CA-03, CA-09, CA-10
- **Pronto quando:**
  - Os testes novos cobrem aviso `"  "`, aviso com tabulação e quebra de linha, e aviso com texto real e espaços ao redor (região de status com o texto exatamente como veio).
  - Com aviso só de espaços: sem `role="status"` e sem `.uk-visually-hidden`.
  - Os testes existentes do arquivo passam sem alteração.
  - Commit `Fix :bug: [#28] Trata aviso só com espaços como ausente no Skeleton`.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library). Deve falhar primeiro: "não cria região de status quando o aviso é só espaços" (hoje a região aparece).
- **Gate:** `npm run typecheck` e `npx vitest run src/components/test/Skeleton.test.tsx`. Lint e formatação não se aplicam.
- **Modelo:** economico
- **Status:** feita (commit c823a14; vermelho visto antes: "não cria região de status quando o aviso é só espaços em branco", com 3 casos; correção: o aviso passa a ser conferido sem os espaços das pontas; gate de fase: build e typecheck ok, 313 node:test e 236 Vitest passando; revisão do Fábio pendente)

### T2 [P] Teste que garante o botão de ícone com rótulo só de espaços igual ao vazio

- **O quê:** acrescentar testes que provam que o botão de ícone com rótulo só de espaços tem o mesmo resultado que com rótulo vazio, sem mudar o componente.
- **Onde:** `src/components/test/IconButton.test.tsx`. O componente não muda.
- **Dev:** dev-frontend
- **Depende de:** nada
- **Reaproveita:** o teste existente "com rótulo vazio, a verificação de acessibilidade acusa botão sem nome" e o auxiliar `runAxe` do arquivo de teste.
- **Atende:** RN-01, RN-02, RN-04; CA-04, CA-05, CA-06, CA-09
- **Pronto quando:**
  - Os testes novos cobrem rótulo `"  "` e rótulo com tabulação e quebra de linha (a verificação de acessibilidade acusa `button-name`, como no vazio), e rótulo com texto real e espaços ao redor (nome acessível igual ao rótulo como veio, como teste de regressão).
  - Nenhuma linha do componente muda, e os testes existentes passam sem alteração.
  - Se a verificação de acessibilidade não acusar `button-name` com rótulo só de espaços, o dev para e avisa a orchestrator, porque a RN-04 conta com essa verificação.
  - Commit `Test :test_tube: [#28] Garante que o IconButton com rótulo só de espaços é acusado como botão sem nome`.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library + axe). Sem teste vermelho: o comportamento já é o esperado, e os testes novos passam desde o início; eles só fixam o comportamento.
- **Gate:** `npm run typecheck` e `npx vitest run src/components/test/IconButton.test.tsx`. Lint e formatação não se aplicam.
- **Modelo:** economico
- **Status:** feita (commit 77a32df, só teste; a verificação de acessibilidade acusa o botão sem nome com espaços, tabulação e quebra de linha, igual ao vazio; mais o teste de que o texto real com espaços nas pontas continua com nome; gate de fase: build e typecheck ok, 313 node:test e 236 Vitest passando; revisão do Fábio pendente)

### T3 [P] Teste que garante o selo com rótulo só de espaços igual ao vazio

- **O quê:** acrescentar testes que provam que o selo com rótulo só de espaços tem o mesmo resultado que com rótulo vazio, sem mudar o componente.
- **Onde:** `src/components/test/Badge.test.tsx`. O componente não muda.
- **Dev:** dev-frontend
- **Depende de:** nada (U-01 respondida).
- **Reaproveita:** o teste existente "renderiza com rótulo vazio, sem se defender" como modelo das asserções.
- **Atende:** RN-01, RN-02, RN-05; CA-07, CA-08, CA-09
- **Pronto quando:**
  - Os testes novos cobrem rótulo `"  "` (o selo `.uk-badge` aparece, com o ponto e sem texto visível além dos espaços recebidos, como no vazio) e rótulo com texto real e espaços ao redor (selo com ponto e o texto como veio).
  - Nenhuma linha do componente muda, e o teste existente "renderiza com rótulo vazio, sem se defender" fica sem alteração, assim como os demais.
  - Commit `Test :test_tube: [#28] Garante que o Badge com rótulo só de espaços se comporta como com rótulo vazio`.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library). Sem teste vermelho: o comportamento já é o esperado, e os testes novos passam desde o início; eles só fixam o comportamento.
- **Gate:** `npm run typecheck` e `npx vitest run src/components/test/Badge.test.tsx`. Lint e formatação não se aplicam.
- **Modelo:** economico
- **Status:** feita (commit b1ddb39, só teste; gate de fase: build e typecheck ok, 313 node:test e 236 Vitest passando; revisão do Fábio pendente)

## Dúvidas

Product-owner:

- **Respondida (P-01):** botão de ícone com rótulo só de espaços fica como o vazio, sem código novo, só com teste. Vale a RN-04.
- **Respondida (P-02):** selo com rótulo só de espaços fica como o vazio, sem código novo, só com teste. Vale a RN-05, confirmada pelo usuário na U-01.
- **Respondida:** a decisão P-03 da issue #9 continua valendo e não é revogada.

Usuário:

- **U-01 (respondida pelo usuário):** opção C: o selo fica como está, sem mudança no componente, e o comportamento é documentado com teste (T3). Pergunta original: confirma que o selo com rótulo só de espaços continua aparecendo como com rótulo vazio (selo e ponto, sem texto), sem mudança no componente?
- **U-02 (respondida pelo usuário):** aceito. O teste visto falhar antes da correção fica só na T1; a T2 e a T3 fixam o comportamento com testes que passam desde o início. Pergunta original: a issue pede um teste por componente visto falhar antes da correção. Isso só se cumpre no esqueleto de carregamento (T1). No botão de ícone e no selo, o comportamento já é o esperado, e os testes novos só fixam esse comportamento, sem passar por vermelho. Isso atende ao pedido?
