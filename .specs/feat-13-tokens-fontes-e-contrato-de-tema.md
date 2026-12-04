# Entregar no kit os tokens, as fontes e o contrato de tema e movimento que o portfólio precisa

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/13-tokens-fontes-e-contrato-de-tema
> Criada em: 2026-12-04

## Objetivo

O portfólio ainda mantém uma cópia própria dos valores de movimento, layout, código, degradê e tema, e declara as fontes por conta própria. O pacote já leva os arquivos de fonte, mas nenhum arquivo do kit os declara. Por isso, quem instala o kit vê uma fonte genérica, e nenhum erro avisa disso.

Esta tarefa faz o kit entregar:

- esses valores, nos dois temas quando faz sentido;
- um arquivo de fontes que o consumidor carrega, com as 7 fontes do pacote e uma fonte de reserva de métricas ajustadas;
- um arquivo de base opcional (reset, corpo, títulos e foco visível);
- o contrato de tema e de movimento escrito na wiki.

Com isso, o portfólio pode apagar a cópia local (issue #19).

Quem ganha: o portfólio e qualquer projeto que use o kit.

## Regras

Gerais

- **RN-01** Nenhum valor fixo se repete quando já existe um token com esse valor e esse papel. Um valor novo que coincide com um token existente aponta para esse token. Fonte: issue #13.
- **RN-02** Os nomes dos tokens novos seguem o padrão do kit (minúsculas e hífen) e os nomes que o portfólio e a wiki já usam, para a migração não exigir renomear nada. Fonte: usuário.
- **RN-03** Os valores vêm do portfólio (estilos globais, versão 07a4e24 do repositório do portfólio), conforme as decisões do usuário. Fonte: usuário.
- **RN-04** Nenhum código novo tem comentário: nem de linha, nem de bloco, nem de documentação. Fonte: usuário.
- **RN-05** Esta entrega não muda os estilos dos componentes. A troca de valores fixos por tokens nos componentes fica para a última tarefa, depois que o trabalho em paralelo no botão e no chip for mesclado. Fonte: usuário.

Movimento

- **RN-06** O kit entrega estes valores de movimento:
  - a curva padrão do sistema, a mesma que os componentes usam hoje;
  - duração rápida de 120ms, base de 180ms e lenta de 320ms;
  - um ciclo do brilho do esqueleto em 1,4s e uma volta do giro em 700ms;
  - troca de página em 150ms;
  - atraso entre itens de 60ms;
  - escala ao pressionar de 0,97.

  A duração do letreiro (22s) fica só no portfólio. Fonte: usuário (P2).
- **RN-07** Com movimento reduzido, todas as durações e o atraso entre itens viram zero, e a escala ao pressionar volta a 1. Isso vale pelas duas vias do contrato:
  - a página marca o movimento reduzido no atributo de movimento;
  - ou a página não tem o atributo e o sistema pede menos movimento.

  Com o atributo em outro valor, os valores normais valem mesmo que o sistema peça menos movimento. Fonte: usuário (P3) e contrato de movimento da issue #9.

Layout

- **RN-08** O kit entrega estes valores de layout:
  - largura máxima do conteúdo de 73,75rem;
  - altura do cabeçalho de 4rem;
  - medida de leitura de 34rem;
  - espaço de página fluido, de 1,25rem a 3rem (4% da largura da tela);
  - espaço de cartão fluido, de 1,25rem a 2,125rem (3% da largura da tela);
  - borda de 1px e borda ativa de 2px;
  - proporção de mídia de 16 por 9.

  Fonte: usuário (P5).
- **RN-09** O espaço vertical e o horizontal de controle apontam para os espaços que já existem (0,75rem e 1,25rem), sem repetir o valor. Fonte: usuário (P5).

Código, marca e esqueleto

- **RN-10** O kit entrega 8 cores de código, com valor próprio em cada tema:
  - fundo;
  - texto;
  - comentário;
  - palavra-chave;
  - texto entre aspas;
  - número;
  - função;
  - tipo.

  Cada cor de texto tem contraste de pelo menos 4,5:1 sobre o fundo de código do mesmo tema. Se alguma falhar, o valor e o contraste medido ficam registrados, e a troca só acontece depois de perguntar. Fonte: usuário (P4).
- **RN-11** O degradê âmbar da marca vira um token próprio: vertical (180 graus), do âmbar principal ao âmbar variante, igual nos dois temas. Fonte: usuário (P1).
- **RN-12** O fundo da marca é a faixa escura, que já existe como a superfície do cromo da página. Não entra token novo para ele, e o destaque âmbar não é usado como fundo da marca. Fonte: usuário (P1).
- **RN-13** As cores do esqueleto (base e brilho) ficam iguais às do portfólio nos dois temas. Se divergirem, vale o valor do portfólio. Fonte: usuário (P9).

Tema

- **RN-14** O tema claro declara ao navegador o esquema de cor claro, e o escuro declara o esquema escuro. Isso vale pelas mesmas vias do tema: o atributo de tema e, sem ele, a preferência do sistema. Fonte: usuário (U1).
- **RN-15** Um bloco marcado como faixa escura usa o âmbar variante no anel de foco, nos dois temas. O atributo que marca a faixa é contrato do kit. Fonte: usuário (U2).

Fontes

- **RN-16** Um arquivo de fontes, carregável pelo consumidor e exportado pelo pacote, declara todas as fontes incluídas no pacote. Hoje são 7:
  - Bricolage Grotesque, pesos 600 a 800;
  - IBM Plex Sans, pesos 400, 500, 600 e 700;
  - IBM Plex Mono, pesos 400 e 500.

  Fonte: usuário (P6 e P7).
- **RN-17** A fonte de reserva com métricas ajustadas existe só para a IBM Plex Sans. Ela usa a Arial (ou uma equivalente do sistema) nos 4 pesos, com os ajustes de tamanho e de altura do portfólio. A família do corpo passa a incluí-la logo depois da IBM Plex Sans. Fonte: usuário (P8).
- **RN-18** As fontes aparecem com troca imediata para a reserva enquanto carregam (o texto nunca fica invisível), como no portfólio e no catálogo. Fonte: portfólio e catálogo.
- **RN-19** Todo arquivo de fonte declarado existe no pacote publicado, no caminho que o arquivo de fontes aponta. Fonte: issue #13.

Arquivo de base

- **RN-20** O kit entrega um arquivo de base opcional, que o consumidor importa se quiser, exportado pelo pacote. Ele traz:
  - reset;
  - estilo do corpo;
  - estilo dos títulos;
  - foco visível.

  Ele só usa tokens, sem valor fixo que já exista como token. Fonte: usuário.

Documentação

- **RN-21** O contrato de tema e de movimento fica descrito na wiki, com exemplos de uso. A edição da wiki só acontece com liberação do usuário. Fonte: issue #13 e usuário.

## Critérios de aceite

Movimento

- **CA-01** QUANDO o consumidor carrega o arquivo de tokens ENTÃO o sistema DEVE oferecer os valores de movimento da RN-06, com os valores exatos da regra. (RN-02, RN-06)
- **CA-02** QUANDO a página marca o movimento reduzido no atributo de movimento ENTÃO o sistema DEVE oferecer todas as durações e o atraso entre itens com valor zero e a escala ao pressionar com valor 1. (RN-07)
- **CA-03** QUANDO a página não tem o atributo de movimento e o sistema pede menos movimento ENTÃO o sistema DEVE oferecer os mesmos valores reduzidos do CA-02. (RN-07)
- **CA-04** QUANDO a página tem o atributo de movimento com outro valor e o sistema pede menos movimento ENTÃO o sistema DEVE manter os valores normais de movimento. (RN-07)

Layout

- **CA-05** QUANDO o consumidor carrega o arquivo de tokens ENTÃO o sistema DEVE oferecer os valores de layout da RN-08, com os valores exatos da regra. (RN-08)
- **CA-06** QUANDO o consumidor lê o espaço vertical e o horizontal de controle ENTÃO o sistema DEVE entregar uma referência aos espaços de 0,75rem e 1,25rem que já existem, e não o número repetido. (RN-01, RN-09)

- **CA-26** QUANDO a tela é estreita, como a de um celular, ENTÃO o sistema DEVE deixar o espaço de página e o de cartão no mínimo de 1,25rem. QUANDO a tela é larga, como a de um computador, ENTÃO o sistema DEVE deixá-los no máximo: 3rem na página e 2,125rem no cartão. (RN-08)

Código, marca e esqueleto

- **CA-07** QUANDO o consumidor carrega o arquivo de tokens ENTÃO o sistema DEVE oferecer as 8 cores de código, com o valor do tema claro por padrão e o do escuro no tema escuro. (RN-10)
- **CA-08** QUANDO o contraste de cada cor de texto de código é medido sobre o fundo de código do mesmo tema ENTÃO o sistema DEVE ter pelo menos 4,5:1 em todas. Se alguma falhar, o teste aponta qual. (RN-10)
- **CA-09** QUANDO o consumidor usa o token do degradê da marca ENTÃO o sistema DEVE desenhar um degradê vertical do âmbar principal ao âmbar variante, igual nos dois temas, apontando para os tokens de cor que já existem. (RN-01, RN-11)
- **CA-10** QUANDO as cores do esqueleto são comparadas com as do portfólio ENTÃO o sistema DEVE ter os mesmos valores de base e de brilho nos dois temas. (RN-13)

Tema

- **CA-11** QUANDO a página está no tema claro, por atributo ou por preferência do sistema, ENTÃO o sistema DEVE declarar o esquema de cor claro. QUANDO está no tema escuro, por atributo ou por preferência do sistema, ENTÃO o sistema DEVE declarar o esquema escuro. Com o atributo de tema claro, o esquema é claro mesmo que o sistema prefira o escuro. (RN-14)
- **CA-12** QUANDO um bloco está marcado como faixa escura ENTÃO o sistema DEVE usar o âmbar variante no anel de foco dentro dele, nos dois temas. Fora desses blocos, o anel continua com a cor de cada tema. (RN-15)

Fontes

- **CA-13** QUANDO o consumidor importa o arquivo de fontes do pacote ENTÃO o sistema DEVE declarar as 7 fontes da RN-16, cada uma com a família, o peso, o estilo normal e a troca imediata para a reserva. (RN-16, RN-18)
- **CA-14** QUANDO o arquivo de fontes é gerado ENTÃO o sistema DEVE declarar a fonte de reserva da IBM Plex Sans nos 4 pesos, com a Arial e as equivalentes do sistema e os ajustes de tamanho e de altura do portfólio. (RN-17)
- **CA-15** QUANDO o consumidor usa a família do corpo ENTÃO o sistema DEVE listar, nesta ordem: IBM Plex Sans, a fonte de reserva da IBM Plex Sans e as reservas genéricas que já existem. (RN-17)
- **CA-16** QUANDO o pacote é montado ENTÃO o sistema DEVE ter, no lugar que o arquivo de fontes aponta, cada arquivo de fonte declarado nele. Se faltar algum, o teste aponta qual arquivo falta. (RN-19)
- **CA-17** QUANDO uma fonte nova entra no pacote sem ser declarada, ou uma declaração aponta para um arquivo que não existe ENTÃO o sistema DEVE fazer o teste falhar. (RN-16, RN-19)
- **CA-18** QUANDO a lista de arquivos publicados é conferida ENTÃO o sistema DEVE incluir o arquivo de fontes e o arquivo de base, além do que já era publicado, e nada além disso. (RN-16, RN-20)

Arquivo de base

- **CA-19** QUANDO o consumidor importa o arquivo de base ENTÃO o sistema DEVE:
  - zerar as margens e os espaços internos;
  - usar a medida de caixa que inclui a borda;
  - fazer os campos e botões herdarem a fonte;
  - dar ao corpo o fundo da página, a cor de texto corrido, a família, o tamanho e a altura de linha do corpo;
  - dar aos títulos de 1 a 4 a família, o tamanho, o peso, a altura de linha e o espaçamento de letras de cada nível.

  (RN-20)
- **CA-20** QUANDO um elemento recebe foco pelo teclado e o arquivo de base está carregado ENTÃO o sistema DEVE mostrar o anel de foco na cor do anel de foco do tema. (RN-15, RN-20)
- **CA-21** QUANDO o consumidor não importa o arquivo de base ENTÃO o sistema DEVE deixar a página como estava: os tokens, as fontes e os componentes não dependem dele. (RN-20)
- **CA-22** QUANDO o arquivo de base é conferido ENTÃO o sistema DEVE usar só tokens que existem no arquivo de tokens, sem valor fixo que já exista como token, e nenhuma classe sem o prefixo do kit. (RN-01, RN-20)

Repetição e catálogo

- **CA-23** QUANDO o catálogo é gerado ENTÃO o sistema DEVE usar as declarações de fonte geradas pelo kit, e não uma cópia escrita à mão. As fontes no catálogo aparecem como antes, agora com a Bricolage nos pesos 600 a 800. (RN-01, RN-16)
- **CA-24** QUANDO os estilos dos componentes são conferidos, depois da última tarefa, ENTÃO o sistema DEVE usar tokens em todo valor que já tem token: durações, curva, escala ao pressionar, bordas, proporção de mídia, degradê e valores tipográficos de rótulo e legenda. O comportamento visível dos componentes não muda. (RN-01, RN-05)

- **CA-27** QUANDO o catálogo é aberto em tamanho de computador ENTÃO o sistema DEVE mostrá-lo como antes. A única diferença permitida é a faixa de pesos da Bricolage. QUANDO é aberto em tamanho de celular ENTÃO o sistema DEVE mostrar as fontes do kit, sem rolagem lateral nova. (RN-16)
- **CA-28** QUANDO uma página que importa o arquivo de base é vista em celular ou em computador ENTÃO o sistema DEVE mostrar o corpo e os títulos com as fontes e os tamanhos dos tokens, sem rolagem lateral causada pelo arquivo de base. (RN-20)

Documentação

- **CA-25** QUANDO a pessoa abre a wiki ENTÃO o sistema DEVE descrever o contrato de tema (atributo de tema, preferência do sistema, esquema de cor e faixa escura) e o de movimento (atributo de movimento, preferência do sistema e valores reduzidos), com exemplos de uso. (RN-21)

## Critérios de sucesso

- O portfólio consegue trocar a cópia local dos valores de movimento, layout, código, degradê, tema e fontes pelos arquivos do kit, sem renomear nada (issue #19).
- Quem instala o kit e importa o arquivo de fontes vê as fontes do design system, e não uma fonte genérica.
- A suíte completa e o build passam, e a lista de arquivos publicados é a esperada.
- Nenhum valor fixo repetido continua nos estilos do kit depois da última tarefa.

## Fora do escopo

- **Duração do letreiro (22s):** fica no portfólio (decisão P2).
- **Tamanhos fluidos de título:** o portfólio usa tamanhos fluidos de título, pesos nomeados e espaçamento de letras largo, que a issue não pede. O kit continua com os tamanhos fixos atuais.
- **Os valores novos no catálogo visual:** o catálogo não ganha seções novas para movimento e layout. As cores de código entram porque fazem parte das cores.
- **Componente de troca de tema:** a escolha do tema continua com o consumidor.
- **Atualização geral da wiki:** fica para a issue #21. Aqui entra só o contrato de tema e de movimento.
- **Mudanças nos estilos dos componentes** antes da mesclagem do trabalho em paralelo no botão e no chip (RN-05).

## Desenho

Peças e contratos:

- **Arquivo de tokens (fonte de verdade):** ganha três seções novas, todas de valores sem tema:
  - movimento, em que cada valor tem um valor normal e um valor reduzido;
  - layout;
  - degradê.

  As cores de código entram na seção de cores, com valor por tema. A seção de tipografia ganha a lista de fontes de reserva com as métricas, a Bricolage passa aos pesos 600 a 800, e a família do corpo inclui a reserva.
- **Gerador do arquivo de tokens:** escreve as seções novas no bloco do tema claro, que é o padrão. Escreve os valores reduzidos em dois blocos de movimento reduzido: o atributo de movimento e a preferência do sistema sem o atributo. Também escreve o esquema de cor nos blocos de tema e a regra da faixa escura.
- **Gerador do arquivo de fontes:** lê a lista de fontes e a de reservas no arquivo de tokens e escreve as declarações. Ele recebe o caminho da pasta de fontes, porque o arquivo do pacote e o do catálogo ficam em lugares diferentes.
- **Montagem do pacote:** passa a gravar o arquivo de fontes e a copiar o arquivo de base junto aos outros dois estilos. O manifesto do pacote exporta os dois e os inclui na lista de arquivos publicados.
- **Teste de fontes:** lê o arquivo de fontes montado e resolve cada endereço a partir do lugar do próprio arquivo. Depois confere o resultado contra a lista real de arquivos do pacote, e não só contra a pasta do repositório.

Nomes dos tokens (variáveis CSS), conforme o portfólio e a wiki:

| Grupo | Nomes |
| --- | --- |
| Movimento | `ease`, `dur-fast`, `dur-base`, `dur-slow`, `dur-shimmer`, `dur-spin`, `dur-page`, `stagger`, `press-scale` |
| Layout | `container-max`, `header-height`, `measure`, `pad-page`, `pad-card`, `pad-control-y`, `pad-control-x`, `border-width`, `border-width-active`, `ratio-media` |
| Código | `code-bg`, `code-text`, `code-comment`, `code-keyword`, `code-string`, `code-number`, `code-function`, `code-type` |
| Marca | `brand-gradient` |
| Fonte de reserva | família `IBM Plex Sans Fallback` |
| Contrato | atributo `data-surface="band"` para a faixa escura, além dos já existentes `data-theme` e `data-motion` |

Valores do portfólio (versão 07a4e24) que a implementação usa:

| Token | Claro | Escuro |
| --- | --- | --- |
| `code-bg` | `#f3f0ea` | `#141210` |
| `code-text` | `#202020` | `#f2eee7` |
| `code-comment` | `#6e6a64` | `#8e8981` |
| `code-keyword` | `#af2472` | `#f38bc4` |
| `code-string` | `#0f7538` | `#7fcb8f` |
| `code-number` | `#ac3a0a` | `#f2a272` |
| `code-function` | `#1560bc` | `#7fb4f0` |
| `code-type` | `#6d3fc0` | `#b9a2f2` |

O contraste foi medido ao escrever esta especificação. A menor razão é a do comentário: 4,72:1 no claro e 5,38:1 no escuro. Todas passam de 4,5:1.

Ajustes da reserva da IBM Plex Sans:

| Peso | Fontes locais | size-adjust | ascent-override | descent-override | line-gap-override |
| --- | --- | --- | --- | --- | --- |
| 400 | Arial, ArialMT, Liberation Sans, Helvetica | 99.68% | 102.83% | 27.59% | 0% |
| 500 | Arial, ArialMT, Liberation Sans, Helvetica | 101.8% | 100.68% | 27.01% | 0% |
| 600 | Arial Bold, Arial-BoldMT, Liberation Sans Bold, Helvetica Bold | 97.5% | 105.13% | 28.21% | 0% |
| 700 | Arial Bold, Arial-BoldMT, Liberation Sans Bold, Helvetica Bold | 98.21% | 104.37% | 28% | 0% |

As cores do esqueleto no portfólio são, no claro, `#eae6df` (base) e `#f3f0ea` (brilho), e no escuro, `#242422` e `#302f2c`. Ao escrever esta especificação, elas eram iguais às do kit.

## Plano de execução

Dev único: Davi (front).

- **Fase 1 (sequencial): T1.**
  - Gate de fase: `npm run typecheck`, `npm test` e `npm run build`.
- **Fase 2 (paralelo): T2 [P] e T3 [P].**
  - As duas editam o arquivo de tokens, mas em partes diferentes: T2 mexe nas cores, no movimento, no layout e no degradê; T3 mexe só na tipografia.
  - Gate de fase: `npm run typecheck`, `npm test` e `npm run build`.
- **Fase 3 (paralelo): T4 [P], T5 [P] e T6 [P].**
  - T4 depende de T3, T5 depende de T2 e T6 depende de T3.
  - Gate de fase: `npm run typecheck`, `npm test` e `npm run build`.
- **Fase 4 (sequencial): T7.**
  - Gate de fase: `npm run typecheck`, `npm test` e `npm run build`, e conferir a lista de publicação com o teste de conteúdo do pacote.
- **Fase 5 (bloqueada, paralelo quando liberada): T8 [P] e T9 [P].**
  - T8 espera a liberação do usuário para editar a wiki.
  - T9 espera a mesclagem do trabalho do Bruno no botão e no chip.
  - Gate de fase: `npm run typecheck`, `npm test` e `npm run build`.

Observações:

- O projeto não tem CI, linter nem formatador configurados. Por isso, o gate não tem lint nem checagem de formatação.
- O typecheck leva cerca de 0,3s (medido ao escrever esta especificação), então ele fica no gate de toda tarefa.
- Regra para todo código desta especificação: nenhum comentário no código (RN-04).

## Tarefas

### T1 - Preparar o gerador de tokens para movimento, layout, degradê e contrato de tema

- **O quê:** o gerador do arquivo de tokens passa a aceitar as seções de movimento (com valor reduzido), layout e degradê, e a escrever o esquema de cor, os blocos de movimento reduzido e a regra da faixa escura. Esta tarefa não acrescenta nenhum valor novo ao arquivo de tokens.
- **Onde:**
  - `src/tokens/buildTokensCss.ts`;
  - `src/tokens/types/` (tipos novos para o token de movimento e para as seções novas em `DesignTokens`);
  - `src/tokens/test/buildTokensCss.test.ts`.
- **Dev:** Davi.
- **Depende de:** nada.
- **Reaproveita:**
  - a montagem de blocos e de declarações sem tema;
  - a checagem de nomes repetidos;
  - os blocos de tema que já existem (`:root`, `[data-theme="dark"]` e a preferência do sistema);
  - o modelo de movimento reduzido de `components.css`.
- **Atende:** RN-02, RN-07, RN-14 e RN-15; CA-02, CA-03, CA-04, CA-11 e CA-12 (no gerador, com tokens de exemplo no teste).
- **Pronto quando:**
  - com tokens de exemplo, o arquivo gerado tem as declarações sem tema no bloco claro;
  - os valores reduzidos aparecem em `:root[data-motion="reduced"]` e em `@media (prefers-reduced-motion: reduce) { :root:not([data-motion]) {...} }`;
  - o esquema de cor `light` aparece no bloco claro e `dark` nos dois blocos escuros;
  - `[data-surface="band"]` aponta o anel de foco para o âmbar variante;
  - um nome repetido entre as seções novas e as antigas é recusado com erro;
  - o gate passa.
- **Teste:** unitário. Primeiro deve falhar o teste "escreve o valor reduzido de movimento quando a página marca o movimento reduzido".
- **Gate:** `npm run typecheck` e `node --test src/tokens/test/buildTokensCss.test.ts`.
- **Modelo:** padrao.
- **Status:** feita (commit 6b04fdc).

### T2 [P] - Acrescentar os valores de movimento, layout, código e degradê ao arquivo de tokens

- **O quê:** o arquivo de tokens recebe os valores das RN-06, RN-08, RN-09, RN-10 e RN-11, com os nomes da tabela do Desenho e uma descrição de uso para cada um. Os testes provam os valores, o contraste do código e as cores do esqueleto.
- **Onde:**
  - `tokens/tokens.json` (seções de cor, movimento, layout e degradê; não mexe na tipografia);
  - testes em `src/tokens/test/` (por exemplo, um teste dos valores gerados a partir do arquivo real de tokens e um de contraste);
  - `src/catalog/colorGroupLabels.ts`, se o grupo de cores de código precisar de rótulo no catálogo.
- **Dev:** Davi.
- **Depende de:** T1.
- **Reaproveita:**
  - o gerador de T1;
  - os valores do portfólio listados no Desenho;
  - os tokens `space-3`, `space-5`, `brand-primary` e `brand-variant`, como referência.
- **Atende:** RN-01, RN-02, RN-03, RN-06, RN-08, RN-09, RN-10, RN-11, RN-12 e RN-13; CA-01, CA-05, CA-06, CA-07, CA-08, CA-09, CA-10 e CA-26.
- **Pronto quando:**
  - o arquivo de tokens gerado tem cada valor da tabela do Desenho e das regras;
  - `pad-control-y` e `pad-control-x` apontam para `space-3` e `space-5`;
  - `brand-gradient` aponta para `brand-primary` e `brand-variant`;
  - o teste de contraste mede as 7 cores de texto de código sobre `code-bg` nos dois temas e exige 4,5:1. Se alguma falhar, registre o valor e a razão e pergunte antes de trocar;
  - o teste do esqueleto compara `skeleton-base` e `skeleton-sheen` com os valores do portfólio fixados no próprio teste. O teste não lê o repositório do portfólio, para não depender de dados de fora;
  - nenhum token novo leva o nome de um que já existe;
  - nenhum token de fundo da marca é criado (RN-12);
  - o gate passa.
- **Teste:** unitário. Primeiro deve falhar o teste "o arquivo de tokens gerado traz a curva e as durações de movimento".
- **Gate:** `npm run typecheck`, `node --test "src/tokens/**/*.test.ts"` e `node --test scripts/test/buildTokens.test.ts`.
- **Modelo:** economico.
- **Status:** feita (commit 3f3a120).

### T3 [P] - Gerar as declarações de fonte a partir do arquivo de tokens

- **O quê:** um gerador novo escreve as declarações das 7 fontes da lista de fontes e as 4 da reserva da IBM Plex Sans, recebendo o caminho da pasta de fontes. O arquivo de tokens passa a ter a lista de reservas, a Bricolage de 600 a 800 e a família do corpo com a reserva.
- **Onde:**
  - um gerador novo em `src/tokens/` (por exemplo, `buildFontsCss.ts`) com o teste em `src/tokens/test/`;
  - tipos novos em `src/tokens/types/` (fonte e fonte de reserva);
  - `tokens/tokens.json` (só a seção `type`).
- **Dev:** Davi.
- **Depende de:** T1, só para não editar os tipos de `DesignTokens` ao mesmo tempo.
- **Reaproveita:**
  - a lista de fontes que já existe em `type.fonts`, que hoje nenhum código lê (item 13 da página "Pontos a revisar" da wiki);
  - as métricas da tabela do Desenho;
  - a forma de formatar blocos do gerador de tokens.
- **Atende:** RN-04, RN-16, RN-17 e RN-18; CA-13, CA-14 e CA-15.
- **Pronto quando:**
  - o gerador escreve uma declaração por fonte da lista, com família, endereço no caminho recebido, formato woff2, peso, estilo normal e troca imediata;
  - o gerador escreve as 4 declarações da reserva com as fontes locais e as métricas da tabela;
  - a família do corpo gerada lista a IBM Plex Sans, a reserva e as reservas genéricas;
  - a Bricolage é declarada de 600 a 800;
  - o gate passa.
- **Teste:** unitário. Primeiro deve falhar o teste "declara uma fonte para cada arquivo da lista de fontes, no caminho recebido".
- **Gate:** `npm run typecheck` e `node --test "src/tokens/**/*.test.ts"`.
- **Modelo:** padrao.
- **Status:** feita (commit 6707e13).

### T4 [P] - Publicar o arquivo de fontes no pacote e provar que cada fonte existe

- **O quê:** a montagem do pacote grava o arquivo de fontes ao lado do arquivo de tokens, com endereços que apontam para a pasta de fontes do pacote. O manifesto o exporta e o inclui na publicação, e um teste prova que cada arquivo declarado está no pacote.
- **Onde:**
  - `src/build/buildPackage.ts` e o teste dele;
  - `package.json` (`files` e `exports`, com a entrada `./fonts.css`);
  - `scripts/test/packageContents.test.ts`;
  - `scripts/test/build.test.ts`.
- **Dev:** Davi.
- **Depende de:** T3.
- **Reaproveita:**
  - o gerador de T3;
  - a lista de publicação já usada no teste de conteúdo do pacote;
  - a checagem de prefixo de classes do build.
- **Atende:** RN-16 e RN-19; CA-13, CA-16, CA-17 e CA-18.
- **Pronto quando:**
  - o build grava o arquivo de fontes na pasta de saída;
  - o pacote exporta `./fonts.css` e o publica;
  - o teste de conteúdo espera o arquivo novo;
  - um teste lê o arquivo de fontes montado, resolve cada endereço a partir do lugar do arquivo e confere que cada um está na lista real de publicação. Ele aponta o arquivo que falta;
  - o mesmo teste falha se um arquivo `.woff2` da pasta de fontes não for declarado. Ele conta só arquivos `.woff2`, e não as licenças em `fonts/licenses/`;
  - o gate passa.
- **Teste:** integração. Primeiro deve falhar o teste "cada arquivo de fonte declarado no arquivo de fontes está no pacote publicado".
- **Gate:** `npm run typecheck`, `node --test scripts/test/packageContents.test.ts scripts/test/build.test.ts` e `node --test "src/build/**/*.test.ts"`.
- **Modelo:** padrao.
- **Status:** feita (commit 95afc13).

### T5 [P] - Criar o arquivo de base opcional

- **O quê:** um arquivo de estilos de base traz reset, corpo, títulos de 1 a 4 e foco visível, usando só tokens.
- **Onde:**
  - um arquivo novo em `src/styles/` (por exemplo, `base.css`);
  - o teste dele em `src/styles/test/`.
- **Dev:** Davi.
- **Depende de:** T2, para que os tokens usados existam.
- **Reaproveita:**
  - o estilo global do portfólio (reset, corpo, títulos e foco visível), como referência de comportamento;
  - os tokens de tipografia que já existem, por nível de título;
  - os auxiliares de teste de estilos em `src/styles/test/`;
  - a checagem de prefixo de classes.
- **Atende:** RN-01, RN-04 e RN-20; CA-19, CA-20, CA-21, CA-22 e CA-28.
- **Pronto quando:**
  - o arquivo zera margens e espaços internos, usa a caixa com borda e faz os controles herdarem a fonte;
  - o corpo usa `bg-page`, `text-body`, a família, o tamanho e a altura de linha do corpo;
  - cada título de 1 a 4 usa os tokens do seu nível;
  - o foco visível usa `focus-ring`, com a espessura e o afastamento definidos na Dúvida D-01;
  - um teste confere que toda variável usada existe no arquivo de tokens gerado;
  - não há classe sem prefixo;
  - nenhum componente nem o arquivo de tokens depende do arquivo de base;
  - o gate passa.
- **Teste:** unitário, sobre o texto do estilo. Primeiro deve falhar o teste "toda variável usada no arquivo de base existe no arquivo de tokens".
- **Gate:** `npm run typecheck` e `node --test "src/styles/**/*.test.ts"`.
- **Modelo:** padrao.
- **Status:** feita (commit 6f696c2; foco visível conforme a D-01 respondida).

### T6 [P] - Fazer o catálogo usar as declarações de fonte geradas

- **O quê:** o catálogo deixa de repetir à mão as declarações de fonte e os valores do corpo, e passa a usar o gerador de T3 e os tokens.
- **Onde:**
  - `scripts/buildCatalog.ts`;
  - `src/catalog/buildCatalogHtml.ts` (link para o arquivo de fontes);
  - `src/catalog/catalog.css` (remove as declarações de fonte e troca o tamanho e a altura de linha fixos do corpo pelos tokens);
  - os testes do catálogo.
- **Dev:** Davi.
- **Depende de:** T3.
- **Reaproveita:** o gerador de T3, com o caminho de fontes do catálogo, e os tokens de tipografia do corpo.
- **Atende:** RN-01 e RN-16; CA-23 e CA-27.
- **Pronto quando:**
  - o catálogo gerado traz o arquivo de fontes gerado e o carrega na página;
  - o estilo do catálogo não tem mais declarações de fonte nem o tamanho e a altura de linha do corpo fixos;
  - as fontes aparecem como antes ao abrir o catálogo, com a Bricolage de 600 a 800;
  - o gate passa.
- **Teste:** integração. Primeiro deve falhar o teste "o catálogo gerado carrega as declarações de fonte geradas".
- **Gate:** `npm run typecheck` e `node --test "src/catalog/**/*.test.ts" scripts/test/buildCatalog.test.ts`.
- **Modelo:** economico.
- **Status:** feita (commit 741566d).

### T7 - Publicar o arquivo de base no pacote

- **O quê:** a montagem do pacote copia o arquivo de base. O manifesto o exporta como `./base.css` e o inclui na publicação.
- **Onde:**
  - `src/build/buildPackage.ts` e o teste dele;
  - `package.json` (`files` e `exports`);
  - `scripts/test/packageContents.test.ts`;
  - `scripts/test/build.test.ts`.
- **Dev:** Davi.
- **Depende de:** T4 (mesmos arquivos) e T5.
- **Reaproveita:** a cópia do estilo dos componentes na montagem e a checagem de prefixo de classes do build, estendida ao arquivo de base.
- **Atende:** RN-20; CA-18, CA-21 e CA-22.
- **Pronto quando:**
  - o build grava o arquivo de base;
  - o pacote exporta `./base.css` e o publica;
  - o teste de conteúdo espera exatamente os arquivos antigos mais o arquivo de fontes e o de base;
  - a checagem de prefixo passa no arquivo de base;
  - o gate passa.
- **Teste:** integração. Primeiro deve falhar o teste "publica o arquivo de base".
- **Gate:** `npm run typecheck`, `node --test scripts/test/packageContents.test.ts scripts/test/build.test.ts` e `node --test "src/build/**/*.test.ts"`.
- **Modelo:** economico.
- **Status:** feita (commit 14b18a8).

### T8 [P] - Descrever o contrato de tema e de movimento na wiki

- **O quê:** a wiki passa a descrever o contrato de tema e o de movimento, os tokens novos, o arquivo de fontes e o arquivo de base, com exemplos de uso.
- **Onde:** no clone da wiki `/home/felipe/pessoal/ui-kit.wiki-clone`, que é o único repositório git da wiki e publica com commit e push no remoto da wiki. As páginas são "Fundamentos: movimento e estados", "Fundamentos: temas e ícones", "Fundamentos: tipografia" e "Fundamentos: espaço, forma e elevação". A pasta `/home/felipe/pessoal/ui-kit.wiki` não é git e está desatualizada, então não deve ser usada.
- **Dev:** Davi, ou quem a orchestrator indicar.
- **Depende de:** liberação do usuário para editar a wiki (ainda não dada) e T7.
- **Reaproveita:** a seção de movimento reduzido e a de "como o CSS gerado aplica o tema", que já existem na wiki.
- **Atende:** RN-21; CA-25.
- **Pronto quando:**
  - a wiki explica os atributos de tema, de movimento e da faixa escura, os valores reduzidos e o esquema de cor;
  - a wiki mostra como importar os arquivos de tokens, fontes, base e componentes;
  - o aviso de que o arquivo de tokens não tem seção de movimento é retirado;
  - as mudanças estão publicadas.
- **Teste:** nenhum (documentação).
- **Gate:** conferir que os nomes citados na wiki existem no arquivo de tokens gerado (`npm run build`).
- **Modelo:** economico.
- **Status:** feita (commit local 4208ce4 no clone da wiki, sem push).

### T9 [P] - Trocar os valores fixos dos componentes pelos tokens

- **O quê:** os estilos dos componentes passam a usar os tokens em todo valor que já tem token, sem mudar o comportamento visível.
- **Onde:** `src/styles/components.css` e os testes de estilo em `src/styles/test/`.
- **Dev:** Davi.
- **Depende de:** T2 e a mesclagem do trabalho do Bruno no botão e no chip.
- **Reaproveita:** os tokens de T2 e os de tipografia que já existem.
- **Atende:** RN-01 e RN-05; CA-24.
- **Pronto quando:** cada um destes valores dá lugar ao seu token, e o gate passa.
  - 120ms → `dur-fast`;
  - a curva → `ease`;
  - 0,97 → `press-scale`;
  - 700ms → `dur-spin`;
  - 1,4s → `dur-shimmer`;
  - as bordas de 1px → `border-width`;
  - a proporção 16 por 9 → `ratio-media`;
  - o degradê do botão principal → `brand-gradient`;
  - no rótulo do campo de texto, o espaçamento de 0.08em e o peso 500 → os tokens de rótulo;
  - na dica e no erro, a altura de linha 1.5 → a da legenda;
  - a espessura e o afastamento do anel de foco → conforme a D-01.
- **Teste:** unitário, sobre o texto do estilo.
  - Os testes de movimento do esqueleto e do giro hoje conferem os valores fixos (1,4s e 700ms). A regra deles muda para "usa o token de duração".
  - Pelo padrão de testes, essa troca precisa ser confirmada pelo usuário antes. O motivo é que a regra mudou, e não fazer o teste passar.
  - Primeiro deve falhar o teste "o brilho do esqueleto usa a duração de brilho dos tokens".
- **Gate:** `npm run typecheck` e `node --test "src/styles/**/*.test.ts"`, mais `npx vitest run` para os testes de componente.
- **Modelo:** economico.
- **Status:** feita (commit d9461db, `Refactor :recycle: [#13] Troca os valores fixos dos componentes pelos tokens`; revisão do Fábio aprovada; QA da Gabi passou).
  - Vermelho visto antes: 15 falhas no teste novo `componentTokens.test.ts`, por exemplo "as transições do Button usam a duração rápida e a curva dos tokens".
  - Quatro testes existentes passaram de "valor fixo" para "usa o token": pela D-05 para o giro e o brilho (`spinnerMotion` e `skeletonMotion`); pela D-01 e pelo CA-24/RN-11 para o foco (`buttonMotion` e `iconButtonMotion`) e para o degradê.
  - Ficam como estavam: a palavra-chave `ease` nas transições de cor, o hover do primário (`brand-hover`), o 1px do `visually-hidden` e o `line-height` 1.2 do Badge.
  - O `.catalog-icon` passou a usar `var(--border-width)`, sugestão do reviewer na #14.
  - Gate de fase: typecheck ok, 313 node:test e 210 Vitest passando, build e catalog ok.
  - Revisão: o reviewer (Fábio) aprovou a T9 e o rebase. A comparação dos commits antes e depois do rebase (range-diff) mostrou 8 commits idênticos, só a T6 mudou, e os valores dos tokens são iguais aos valores fixos que eles substituíram.

## Achados

- **QA da Gabi:** a T9 não teve regressão visual. No Chromium, 33 propriedades de estilo foram comparadas com a main, incluindo o movimento reduzido. CA-26 a CA-28, CA-12, CA-19 e CA-20 passaram no relatório anterior.
- **Botão principal pressionado no tema escuro:** o fundo por trás dele mudou levemente (266 pixels diferentes nas bordas, no máximo 16 de 255 por canal). A causa é o esquema de cores do contrato de tema, não a T9.
- **O que o QA não testou:** Firefox, Safari e os componentes React de verdade.
- **Revisão:** o reviewer (Fábio) aprovou o rebase e a T9, sem achado em aberto.

- **Rebase na main:** depois do merge dos PRs #32 e #30, a branch foi rebaseada na main e os hashes das tarefas mudaram. Os status acima trazem os hashes novos: T1 6b04fdc, T2 3f3a120, T3 6707e13, T4 95afc13, T5 6f696c2, T6 741566d e T7 14b18a8. A T8 segue com o commit 4208ce4 no clone da wiki, sem push.

- **Rolagem lateral do catálogo em celular e a issue #29:** a página do catálogo a 375 px já tem rolagem para os lados (largura de 393 px) antes desta tarefa. Isso é a issue #29, não uma regressão; o "sem rolagem lateral nova" do CA-27 se compara com essa situação. Decisão da product-owner (Rika), registrada na #14.

## Dúvidas

Product-owner

- **D-01. Anel de foco:** a espessura (2px) e o afastamento (2px) usam o token de borda ativa (2px) ou ganham tokens próprios, como espessura e afastamento do anel de foco? Isso afeta o foco visível do arquivo de base (T5) e os componentes (T9).
  - **Respondida (product-owner, Rika):** a espessura do anel usa o token de borda ativa, e o afastamento ganha um token novo, `focus-offset`, de 2px.
- **D-02. Faixa escura no tema claro:** a superfície do cromo, escolhida como fundo da marca, tem no tema claro o mesmo valor do fundo da página (`#fbf9f5`). No claro, então, ela não é uma faixa escura. Isso é o esperado, ou o fundo da marca no claro precisa de outro valor?
  - **Respondida:** o fundo da marca fica igual ao do portfólio. No tema claro ele tem o mesmo valor do fundo da página, e isso é o esperado.
- **D-03. Conteúdo do arquivo de base:** além de reset, corpo, títulos e foco visível, o arquivo inclui o resto do estilo global do portfólio? Isso cobre:
  - link sublinhado na cor de link;
  - parágrafo limitado à medida de leitura;
  - rolagem com folga do cabeçalho;
  - barra de rolagem fina;
  - corte global de animações com movimento reduzido.

  Sem resposta, entra só o que a RN-20 lista.
  - **Respondida (product-owner, Rika):** o arquivo de base leva só reset, corpo, títulos e foco visível. Link, parágrafo, rolagem, barra de rolagem e corte global de animação ficam de fora, porque os tokens de duração a zero já cobrem os componentes. O usuário pode ampliar depois, em uma issue nova.

Usuário

- **D-04. Wiki:** a edição da wiki (T8) ainda não foi liberada.
  - **Respondida:** a edição foi liberada e a T8 foi feita (commit local 4208ce4 no clone da wiki).
- **D-05. Testes de movimento:** a mudança na regra dos testes do esqueleto e do giro (T9), de "valor fixo" para "usa o token", precisa ser confirmada antes da T9.
  - **Respondida (usuário):** os testes de movimento do esqueleto e do giro passam de "valor fixo" para "usa o token" quando a T9 for feita.
