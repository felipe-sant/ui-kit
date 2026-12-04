# Texto só com espaços é tratado como preenchido no campo de texto e no indicador de carregamento

> Status: em-andamento
> Tipo: bug
> Tamanho: media
> Branch: fix/23-texto-so-com-espacos
> Criada em: 2026-12-04

Issue: #23

## Comportamento observado

- No campo de texto, uma mensagem de erro formada só por espaços (por exemplo, dois espaços) deixa o campo marcado como inválido, cria um alerta para leitor de tela e mostra apenas o ícone de alerta, sem nenhum texto. A dica do campo, se houver, some, porque o sistema acha que há um erro para mostrar.
- Com a opção de focar no erro ligada, o campo recebe o foco quando o erro passa de vazio para "só espaços", como se um erro de verdade tivesse aparecido.
- No indicador de carregamento, um rótulo formado só por espaços faz o indicador virar uma região de status para leitor de tela, com um texto escondido que não diz nada.

## Comportamento esperado

Texto só com espaços vale como vazio:

- No campo de texto, um erro só com espaços se comporta exatamente como sem erro: o campo não fica inválido, não há alerta nem ícone, e a dica aparece normalmente se existir. O foco não é movido por causa dele.
- No indicador de carregamento, um rótulo só com espaços se comporta como sem rótulo: o indicador fica escondido do leitor de tela e não há região de status.

## Regras

- RN-01: Um texto formado só por espaços em branco (espaço, tabulação, quebra de linha ou a mistura deles) vale como vazio. (issue #23)
- RN-02: Um texto com conteúdo real e espaços ao redor continua valendo como preenchido. (issue #23, pela mesma regra)
- RN-03: No campo de texto, um erro vazio pela RN-01 é tratado como ausência de erro, inclusive para a regra de focar o campo quando um erro aparece. (issue #23)
- RN-04: No campo de texto, uma dica vazia pela RN-01 é tratada como ausência de dica. (orchestrator, pela regra geral da issue; ver Dúvidas)
- RN-05: No indicador de carregamento, um rótulo vazio pela RN-01 é tratado como ausência de rótulo. (issue #23)

## Impacto

Quem usa leitor de tela ouve um erro ou um status sem conteúdo, e quem vê a tela encontra um campo marcado como errado com um ícone de alerta sem explicação. Afeta qualquer tela que monte a mensagem de erro, a dica ou o rótulo do indicador a partir de um texto que pode chegar só com espaços.

## Como reproduzir

1. Mostre um campo de texto com rótulo "Nome", dica "Como devo te chamar" e erro formado por dois espaços.
2. Observe que o campo fica marcado como inválido, aparece só o ícone de alerta e a dica some; o leitor de tela anuncia um alerta vazio.
3. Mostre o indicador de carregamento com rótulo formado por dois espaços.
4. Observe que ele vira uma região de status para leitor de tela, com texto escondido vazio.

## Evidência

Leitura do código atual (base main, commit 38f244a):

- O campo de texto decide se há erro, qual mensagem mostrar, a marca de inválido, o alerta e o ícone conferindo apenas se o texto do erro existe e não é a string vazia. Dois espaços passam nessa conferência.
- A regra de focar no erro também compara só se havia erro antes e se há erro agora, sem ignorar espaços.
- O indicador de carregamento considera que tem rótulo quando o rótulo existe e é diferente da string vazia. Dois espaços passam.
- Os testes atuais já cobrem a string vazia nos dois componentes (erro vazio, dica vazia, rótulo vazio), mas nenhum cobre texto só com espaços.

## Causa suspeita

Hipótese: a conferência de "tem texto" olha só se o valor existe e não é vazio, sem desconsiderar espaços em branco. Isso acontece em três pontos do campo de texto (erro, dica e foco no erro) e em um ponto do indicador de carregamento.

## Critérios de aceite

Campo de texto:

- CA-01: QUANDO o campo recebe um erro formado só por espaços ENTÃO o sistema DEVE deixar o campo sem marca de inválido, sem alerta para leitor de tela e sem ícone de alerta. (RN-01, RN-03) Este teste falha antes da correção.
- CA-02: QUANDO o campo recebe uma dica e um erro formado só por espaços ENTÃO o sistema DEVE mostrar a dica normalmente, como descrição do campo, e não como alerta. (RN-01, RN-03)
- CA-03: QUANDO o erro é formado só por tabulações e quebras de linha (com ou sem espaços) ENTÃO o sistema DEVE se comportar como no CA-01. (RN-01)
- CA-04: QUANDO o erro tem texto real com espaços ao redor ENTÃO o sistema DEVE continuar marcando o campo como inválido, com alerta e ícone, como hoje. (RN-02)
- CA-05: QUANDO o erro é a string vazia ou não é informado ENTÃO o sistema DEVE continuar se comportando como hoje, sem erro. (RN-01)
- CA-06: QUANDO a opção de focar no erro está ligada e o erro passa de ausente para só espaços ENTÃO o sistema NÃO DEVE mover o foco para o campo. (RN-03)
- CA-07: QUANDO a opção de focar no erro está ligada e o erro passa de só espaços para um texto real ENTÃO o sistema DEVE focar o campo, como acontece hoje ao passar de vazio para preenchido. (RN-03)
- CA-08: QUANDO a opção de focar no erro está ligada e o erro passa de um texto real para só espaços ENTÃO o sistema NÃO DEVE mudar o foco. (RN-03)
- CA-09: QUANDO o campo recebe uma dica formada só por espaços e nenhum erro ENTÃO o sistema DEVE se comportar como sem dica: sem área de mensagem e sem descrição ligada ao campo. (RN-01, RN-04)
- CA-10: QUANDO o campo pede espaço reservado para a mensagem e o erro é só espaços ENTÃO o sistema DEVE reservar o espaço vazio, como faz quando não há mensagem, sem ícone e sem alerta. (RN-01, RN-03)

Indicador de carregamento:

- CA-11: QUANDO o indicador recebe um rótulo formado só por espaços ENTÃO o sistema DEVE escondê-lo do leitor de tela, sem região de status e sem texto escondido. (RN-01, RN-05) Este teste falha antes da correção.
- CA-12: QUANDO o rótulo é formado só por tabulações e quebras de linha ENTÃO o sistema DEVE se comportar como no CA-11. (RN-01, RN-05)
- CA-13: QUANDO o rótulo tem texto real com espaços ao redor ENTÃO o sistema DEVE continuar sendo uma região de status com o texto lido, como hoje. (RN-02, RN-05)

O que já funcionava:

- CA-14: QUANDO a suíte completa roda ENTÃO todos os testes que já existiam dos dois componentes (incluindo erro vazio, dica vazia, rótulo vazio, foco no erro e acessibilidade) DEVEM continuar passando sem alteração. (RN-01 a RN-05)

## Fora do escopo

- Outros componentes (botão, botão de ícone, selo, etiqueta, esqueleto de carregamento): ficam fora por decisão da orchestrator; os casos parecidos estão em "Achados fora do escopo".
- Mudar o texto mostrado quando há conteúdo real com espaços ao redor (por exemplo, tirar esses espaços antes de mostrar): a correção só decide se o texto conta como vazio, não altera o que é exibido. Ver Dúvidas.
- Mudança visual ou de estilo: a aparência com erro, dica ou rótulo de verdade não muda.

## Achados fora do escopo

Mesmo padrão encontrado na leitura do código, sem tarefa nesta especificação:

- Esqueleto de carregamento: o aviso para leitor de tela é mostrado sempre que o texto do aviso existe e não é vazio. Com só espaços, cria uma região de status vazia, o mesmo problema do indicador de carregamento.
- Botão de ícone: o nome acessível vem do rótulo sem conferência. Com rótulo só de espaços, o botão fica sem nome para leitor de tela.
- Selo: o rótulo é mostrado sem conferência. Com só espaços, aparece um selo vazio.

## Plano de execução

As duas tarefas mexem em componentes e arquivos de teste diferentes e não dependem uma da outra, então podem rodar ao mesmo tempo. Nenhuma toca em conteúdo sincronizado. Cada tarefa vira um único commit com teste e correção juntos (`Fix :bug: [#23] ...`): o teste é escrito primeiro e visto falhando antes da correção, e o commit só sai com tudo verde. Cada componente resolve a conferência de texto vazio dentro de si mesmo, sem criar uma função compartilhada, para as tarefas não editarem o mesmo arquivo; se o dev preferir uma função compartilhada, ela vira uma tarefa anterior e as duas passam a depender dela.

- Fase 1 (paralelo): T1 [P] T2 [P]
- Gate de fase: `npm run build`, `npm test` (suíte completa: testes Node e Vitest) e `npm run typecheck`, rodados uma vez ao fim da fase e antes do reviewer.

O projeto não tem linter nem formatador configurados (não há configuração de ESLint nem de Prettier e o `package.json` não tem esses comandos) e não tem CI em `.github/workflows`. A checagem de tipos é rápida e fica no gate de cada tarefa.

## Tarefas

### T1 [P] Erro e dica só com espaços contam como vazios no campo de texto

- **O quê:** fazer o campo de texto tratar erro e dica formados só por espaços em branco como ausentes, inclusive na regra de focar no erro.
- **Onde:** `src/components/TextField.tsx`, `src/components/textField/useFocusOnError.ts` e `src/components/test/TextField.test.tsx`.
- **Dev:** dev-frontend
- **Depende de:** nada
- **Reaproveita:** os testes existentes "erro vazio se comporta como sem erro", "dica vazia sem erro se comporta como sem dica" e os de foco no erro (`rerender` com `focusOnError`, botão externo focado), além do auxiliar `description` do arquivo de teste.
- **Atende:** RN-01 a RN-04; CA-01 a CA-10, CA-14
- **Pronto quando:**
  - Os testes novos cobrem erro com `"  "` (com e sem dica), erro com tabulação e quebra de linha, erro com texto real e espaços ao redor, dica com `"  "`, espaço reservado com erro só de espaços e as três transições de foco (ausente para espaços, espaços para texto real, texto real para espaços).
  - Com erro só de espaços: sem `aria-invalid`, sem a classe de inválido, sem `role="alert"`, sem ícone de alerta, e a dica (quando existe) descreve o campo.
  - O hook de foco recebe um valor que já considera só espaços como ausente (ou faz a mesma conferência), sem mudar o comportamento dos testes de foco existentes.
  - Os testes existentes do arquivo passam sem alteração.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library). Deve falhar primeiro: "erro só com espaços se comporta como sem erro" (espera campo sem `aria-invalid` e sem alerta; hoje o campo fica inválido).
- **Gate:** `npm run typecheck` e `npx vitest run src/components/test/TextField.test.tsx`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** feita (commit 001f520; 8 testes vermelhos antes; TextField.test 36/36; o useFocusOnError não precisou mudar; gate de fase: build ok, npm test com 164 Node e 150 Vitest passando, typecheck ok)

### T2 [P] Rótulo só com espaços conta como ausente no indicador de carregamento

- **O quê:** fazer o indicador de carregamento tratar o rótulo formado só por espaços em branco como sem rótulo.
- **Onde:** `src/components/Spinner.tsx` e `src/components/test/Spinner.test.tsx`.
- **Dev:** dev-frontend
- **Depende de:** nada
- **Reaproveita:** o teste existente "rótulo vazio se comporta como sem rótulo, sem região de status" como modelo das asserções (sem `status`, `aria-hidden="true"`, sem `.uk-visually-hidden`).
- **Atende:** RN-01, RN-02, RN-05; CA-11 a CA-14
- **Pronto quando:**
  - Os testes novos cobrem rótulo `"  "`, rótulo com tabulação e quebra de linha, e rótulo com texto real e espaços ao redor (continua sendo região de status com o texto lido).
  - Com rótulo só de espaços: sem `role="status"`, com `aria-hidden="true"` e sem o texto escondido.
  - Os testes existentes do arquivo passam sem alteração.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library). Deve falhar primeiro: "rótulo só com espaços se comporta como sem rótulo, sem região de status" (hoje aparece a região de status).
- **Gate:** `npm run typecheck` e `npx vitest run src/components/test/Spinner.test.tsx`. Lint e formatação não se aplicam.
- **Modelo:** economico
- **Status:** feita (commit 4d82c5f; vermelho visto antes; typecheck ok; Spinner.test 13/13; gate de fase: build ok, npm test com 164 Node e 150 Vitest passando, typecheck ok)

## Dúvidas

Product-owner:

- A dica só com espaços também deve valer como sem dica (RN-04)? A especificação assume que sim, pela regra geral da issue ("texto só com espaços vale como vazio"); se a resposta for não, sai a RN-04, o CA-09 e o item correspondente da T1.
- Quando há texto real com espaços ao redor (por exemplo, " Informe o nome "), o texto deve ser mostrado como veio (como hoje) ou sem os espaços das pontas? A especificação mantém como veio.

Usuário:

- Os achados fora do escopo (esqueleto de carregamento, botão de ícone e selo) devem virar uma issue separada?
