# Tamanho do chip, títulos fluidos e tokens de texto do portfólio

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/59-chip-e-tokens-de-titulo
> Criada em: 2026-12-17
> Aprovação: aprovada pela orchestrator, pela instrução do usuário de seguir o recomendado (2026-12-17)
> Implementação: aprovada pelo reviewer Fábio, sem achado em aberto, com o QA da Gabi e a revisão visual da Helena; mesclada na main pelo PR #62 (merge f6363f1)

Issue: #59

## Objetivo

O portfólio vai migrar para o kit e quer manter o visual de hoje usando só tokens do kit. Para isso, três pontos de tipografia e de tokens precisam ser alinhados:

- o texto do chip passa de 11px para 12px (0,75rem);
- os títulos `display`, `h1` e `h2` passam a variar com a largura da tela, com a mesma regra que o portfólio usa hoje, entre um tamanho mínimo e o máximo de hoje;
- os valores de texto que o portfólio usa e o kit não tem são avaliados: entram no kit a escala de peso (400, 500, 600 e 700), o espaçamento largo de letra e a altura de linha de 1,5, porque mais de um componente os usa; o fundo do rodapé fica no portfólio, porque só o rodapé o usa.

A designer (Rika) decidiu os títulos e os tokens. O chip, a descrição do catálogo e os nomes dos tokens seguem a recomendação desta especificação, aprovada pela orchestrator pela instrução do usuário de seguir o recomendado (ver "Dúvidas"). Se a designer divergir depois, o ajuste entra em commit novo.

O tamanho passou de media para grande porque entram três grupos novos de tokens, o que muda o formato do arquivo de tokens, o gerador do CSS e o catálogo (ver "Desenho").

O que foi visto no código hoje (evidência, não suposição):

- O arquivo de tokens traz os títulos com tamanho fixo (`display` 3,5rem, `h1` 2,5rem, `h2` 1,75rem), com as anotações "Fluido de 40 a 56px", "Fluido de 30 a 40px" e "Fluido de 24 a 28px". A wiki diz que os três maiores são fluidos, e o roadmap da wiki registra a pergunta em aberto "qual é a fórmula?".
- O portfólio usa hoje `display: clamp(2.5rem, 6vw, 3.5rem)`, `h1: clamp(1.875rem, 4vw, 2.5rem)` e `h2: clamp(1.5rem, 3vw, 1.75rem)` (arquivo de estilos global do portfólio).
- O gerador de tokens copia o tamanho da fonte para o CSS exatamente como está escrito. Um valor com `clamp()` sai igual no CSS, sem mudança no gerador.
- O gerador só conhece hoje os grupos de cor, sombra, tipografia (famílias e papéis de texto), espaço, raio, movimento, layout e degradê. Não há lugar para um token solto de peso, de espaçamento de letra ou de altura de linha: os únicos tokens desses tipos são os de cada papel de texto (por exemplo, `font-weight-h1`, `letter-spacing-label`, `line-height-caption`).
- Nenhum teste confere hoje os valores reais de `display`, `h1`, `h2`, `chip` nem os pesos dos papéis de texto. Os testes que citam 2,5rem usam dados de exemplo próprios e não mudam.
- O catálogo mostra cores, tipografia, espaço, raio e sombra. Ele não mostra os tokens de layout, movimento e degradê, e não teria onde mostrar os tokens novos sem uma seção nova.
- O tamanho do chip é usado pelo componente Chip e por quatro textos do catálogo (nome e valores dos tokens, descrição dos exemplos de tipografia e rótulo da escala de espaços). Com 0,75rem, o estilo `chip` fica igual ao estilo `label`.
- O Chip é texto estático, não é clicável e não tem altura mínima de toque. Os chips clicáveis (seleção de uma opção e filtro) usam o tamanho do texto secundário e a altura mínima de toque, e não usam o tamanho do chip.
- `h1` e `h2` são usados pelos títulos da página, pelo módulo de Markdown, pelo título da seção e pelo catálogo. `display` só aparece no exemplo do catálogo e em quem usa o kit.
- O peso 600 já aparece escrito direto em três lugares do kit: no botão, no link de pular para o conteúdo (quando recebe foco) e no cabeçalho de tabela do Markdown. Eles não mudam nesta tarefa.
- O histórico de mudanças tem só a entrada da pré-versão `1.1.0-rc.1`, já publicada, e um teste confere que existe a entrada da versão do pacote.

Levantamento no portfólio (conferido em 2026-12-17 nos estilos do frontend do portfólio, contando os arquivos de estilo de componentes e páginas, fora o arquivo global):

| Valor no portfólio | Arquivos que usam | Usos | Conclusão |
| --- | --- | --- | --- |
| peso 400 (`--weight-regular`) | 2 | 2 ou mais | entra, como parte da escala de peso |
| peso 500 (`--weight-medium`) | 14 | 14 ou mais | entra, como parte da escala de peso |
| peso 600 (`--weight-semibold`) | 16 (botão, formulário de contato, projeto em destaque, filtro, rodapé, cabeçalho, seletor de idioma, erro de carga, documento Markdown, tabela Markdown, alternância de movimento, seleção de uma opção, modal do currículo, link de pular, alternância de tema e página inicial) | 19 | entra; no kit também aparece em 3 componentes |
| peso 700 (`--weight-bold`) | 5, mais o arquivo global | 5 ou mais | entra, como parte da escala de peso |
| peso 800 (`--weight-black`) | 7 (em títulos de destaque) | 7 | não entra: a escala decidida vai até 700, e o `display` do kit já tem o peso 800 no papel dele |
| espaçamento largo `--ls-label-wide` (0,1em) | 5 (complementos e chamada da página Sobre, cartão "agora", seção e página inicial) | 5 ou mais | entra |
| altura de linha `--lh-tight` (1,5) | 6 (cartão de projeto, fatos do projeto, bloco de código do Markdown, estado vazio de projetos, documento de texto e detalhe da trajetória) | 6 ou mais | entra |
| fundo do rodapé `--surface-footer` | 1 (rodapé) | 1 | fica local no portfólio: um uso só |

A mensagem que trouxe a decisão citava a chamada da página Sobre, a seção e os fatos do projeto entre os usos do peso 600. No levantamento, esses arquivos aparecem no espaçamento largo e na altura de linha, não no peso 600. A conclusão não muda, porque o peso 600 tem 16 arquivos.

## Regras

Chip:

- RN-01: O texto do chip tem 0,75rem (12px), em todos os tamanhos de tela e nas duas fontes do chip (mono e corpo). (issue #59; recomendação desta especificação, aprovada pela orchestrator pela instrução do usuário de seguir o recomendado; dúvida 1)
- RN-02: A mudança do chip é só o tamanho do texto. Área de toque, altura de linha e quebra de palavra longa ficam como estão, e o `chip` continua um estilo próprio, separado do `label`. (recomendação desta especificação, aprovada pela orchestrator pela instrução do usuário de seguir o recomendado; dúvidas 1 e 2)

Títulos:

- RN-03: Os títulos têm o mesmo visual do portfólio: `display` de 2,5rem a 3,5rem crescendo com 6% da largura da tela, `h1` de 1,875rem a 2,5rem crescendo com 4% da largura, `h2` de 1,5rem a 1,75rem crescendo com 3% da largura. (designer Rika)
- RN-04: O título nunca fica menor que o mínimo nem maior que o máximo, em nenhuma largura de tela. (issue #59)
- RN-05: O mínimo e o máximo são escritos em `rem`, para seguir o tamanho de fonte que a pessoa escolheu no navegador, e entre eles o tamanho depende só da largura da tela. (designer Rika)
- RN-06: Os títulos continuam legíveis com zoom de 200%. (issue #59)
- RN-07: Os títulos `h3` e `h4` e os demais estilos de texto não mudam. (issue #59)

Tokens do portfólio:

- RN-08: Um valor do portfólio só vira token do kit se mais de um componente do kit ou do portfólio o usar. Um uso só significa valor local de quem o usa. (issue #59; designer Rika)
- RN-09: Para cada valor avaliado fica registrada uma conclusão: entra no kit, com os usos que justificam, ou fica local, com o motivo. (issue #59)
- RN-10: Entra no kit a escala de peso, como tokens soltos: regular 400, médio 500, semibold 600 e negrito 700. O peso 800 não entra. (designer Rika, Q-RI-11)
- RN-11: Entra no kit o espaçamento largo de letra, de 0,1em. (designer Rika, Q-RI-11)
- RN-12: Entra no kit a altura de linha de 1,5 como token solto. (designer Rika, Q-RI-11)
- RN-13: O fundo do rodapé fica local no portfólio, porque só o rodapé o usa. (designer Rika, Q-RI-11)
- RN-14: Os papéis de texto do kit (`display`, `h1` a `h4`, `body-lg`, `body`, `body-sm`, `caption`, `label` e `chip`) mantêm exatamente o peso que têm hoje. (designer Rika)
- RN-15: Os componentes do kit que hoje escrevem um desses valores direto (como o peso 600 do botão, do link de pular para o conteúdo e da tabela do Markdown) não mudam nesta tarefa. (designer Rika e orchestrator)

Catálogo, wiki, histórico e testes:

- RN-16: O catálogo e a wiki mostram os valores novos e os tokens novos. (issue #59)
- RN-17: O histórico de mudanças ganha uma linha que diz, para quem usa o kit, o que ele ganha com esta tarefa. (usuário, pela instrução de seguir o recomendado, repassada pela orchestrator)
- RN-18: Os testes de tokens só mudam depois que a regra estiver confirmada. (issue #59)

## Critérios de aceite

Chip:

- CA-01: QUANDO a página mostra um Chip, em qualquer largura de tela ENTÃO o sistema DEVE mostrar o texto com 0,75rem (12px com o tamanho de fonte padrão do navegador), na fonte mono e na fonte do corpo. (RN-01)
- CA-02: QUANDO um Chip tem uma palavra longa e sem espaços, numa tela de celular (360px ou menos) ENTÃO a palavra DEVE quebrar dentro do chip, sem rolagem para os lados na página, como hoje. Os testes atuais de palavra longa do chip continuam passando sem alteração. (RN-02)
- CA-03: QUANDO a página mostra os chips clicáveis (seleção de uma opção e filtro) ou o esqueleto de chips ENTÃO o sistema DEVE manter a altura mínima de toque e o tamanho de hoje. Os testes atuais desses componentes continuam passando sem alteração. (RN-02)
- CA-04: QUANDO a página mostra um Chip ENTÃO a altura de linha, a borda, o espaçamento interno e a largura mínima do chip curto DEVEM continuar como hoje: só o tamanho do texto muda. (RN-02)

Títulos:

- CA-05: QUANDO a tela tem 360px de largura (celular) ENTÃO o sistema DEVE mostrar `display` com 40px, `h1` com 30px e `h2` com 24px. (RN-03, RN-04)
- CA-06: QUANDO a tela tem 1000px de largura ou mais (computador) ENTÃO o sistema DEVE mostrar `display` com 56px, `h1` com 40px e `h2` com 28px, os mesmos tamanhos de hoje: a tela de computador continua como antes. (RN-03, RN-04)
- CA-07: QUANDO a largura da tela muda ENTÃO cada título DEVE ficar no mínimo até o ponto em que começa a crescer, crescer junto com a largura e parar no máximo, nestes pontos (base de 16px, tolerância de 0,05px):

  | Título | Fica no mínimo até | Exemplo no meio | Chega ao máximo em |
  | --- | --- | --- | --- |
  | `display` | 666,67px (40px) | 800px: 48px | 933,33px (56px) |
  | `h1` | 750px (30px) | 875px: 35px | 1000px (40px) |
  | `h2` | 800px (24px) | 866,67px: 26px | 933,33px (28px) |

  Um teste confere o tamanho em 320px, 360px, nos pontos da tabela, em 1200px e em 1920px. (RN-03, RN-04)
- CA-08: QUANDO a página é vista com zoom de 200% ENTÃO os títulos DEVEM ficar maiores do que com zoom de 100%, nunca menores que o mínimo, e a página não DEVE ganhar rolagem para os lados por causa deles. Um teste confere que, em cada título, o máximo é no máximo 2,5 vezes o mínimo (condição que garante que o texto pode chegar ao dobro do tamanho com o zoom do navegador). A verificação na tela é manual. (RN-06)
- CA-09: QUANDO a pessoa muda o tamanho de fonte padrão do navegador ENTÃO o mínimo e o máximo dos títulos DEVEM acompanhar essa escolha. (RN-05)
- CA-10: QUANDO a página mostra títulos `h3`, `h4` ou qualquer outro estilo de texto ENTÃO o tamanho DEVE ser o de hoje. (RN-07)
- CA-11: QUANDO a página mostra os títulos do módulo de Markdown e o título da seção ENTÃO eles DEVEM seguir a mesma variação de `h1` e `h2`, porque usam os mesmos tokens. (RN-03)
- CA-12: QUANDO o portfólio troca os próprios tamanhos de título pelos tokens do kit ENTÃO os títulos DEVEM ficar iguais aos de hoje, em qualquer largura de tela. (RN-03)

Tokens do portfólio:

- CA-13: QUANDO o CSS dos tokens é gerado ENTÃO ele DEVE trazer os quatro pesos da escala (400, 500, 600 e 700), cada um com o nome da regra de nomes do kit. (RN-10)
- CA-14: QUANDO o CSS dos tokens é gerado ENTÃO ele DEVE trazer o espaçamento largo de letra com 0,1em, e o espaçamento do `label` DEVE continuar com 0,08em. (RN-11, RN-14)
- CA-15: QUANDO o CSS dos tokens é gerado ENTÃO ele DEVE trazer a altura de linha solta de 1,5, e as alturas de linha dos papéis de texto DEVEM continuar como hoje. (RN-12)
- CA-16: QUANDO o CSS dos tokens é gerado ENTÃO ele NÃO DEVE trazer token para o peso 800 solto nem para o fundo do rodapé. (RN-08, RN-10, RN-13)
- CA-17: QUANDO o CSS dos tokens é gerado ENTÃO cada papel de texto DEVE manter o peso de hoje: `display` 800; `h1`, `h2`, `h3` e `h4` 700; `body-lg`, `body`, `body-sm` e `caption` 400; `label` e `chip` 500. (RN-14)
- CA-18: QUANDO o arquivo de tokens tem um token solto com o mesmo nome de um token de papel de texto ENTÃO a geração do CSS DEVE falhar com a mensagem de token repetido, como já acontece com os outros grupos. (RN-10, RN-11, RN-12)
- CA-19: QUANDO a página mostra o botão, o link de pular para o conteúdo e a tabela do Markdown ENTÃO o peso DEVE continuar 600, escrito como hoje. (RN-15)
- CA-20: QUANDO alguém lê esta especificação e a wiki ENTÃO DEVE encontrar a conclusão de cada valor do portfólio (peso 400, 500, 600, 700 e 800, espaçamento largo, altura de linha e fundo do rodapé), com os usos ou o motivo. (RN-08, RN-09, RN-13)

Catálogo, wiki, histórico e testes:

- CA-21: QUANDO o catálogo é gerado ENTÃO ele DEVE mostrar o chip com 0,75rem, os títulos `display`, `h1` e `h2` com os valores novos variando com a largura da tela, e uma seção com os tokens soltos novos (pesos, espaçamento largo e altura de linha), cada um com o nome, o valor, um exemplo e o uso. (RN-16)
- CA-22: QUANDO o catálogo é aberto numa tela de 360px ENTÃO a página NÃO DEVE ter rolagem para os lados, inclusive na descrição dos exemplos de tipografia e na seção nova. Em tela de computador, as seções que já existiam continuam como antes. (RN-16)
- CA-23: QUANDO alguém lê a wiki ENTÃO DEVE encontrar o chip com 12px (0,75rem), os títulos com o mínimo, o máximo e a regra de variação, a pergunta do roadmap sobre os títulos fluidos respondida e os tokens novos com o uso de cada um. (RN-09, RN-16)
- CA-24: QUANDO alguém lê o histórico de mudanças ENTÃO DEVE encontrar uma linha que diz o que o kit ganha (títulos que variam com a largura da tela, chip maior e os tokens novos de peso, espaçamento e altura de linha), sem apagar nem mudar a entrada da `1.1.0-rc.1`. (RN-17)
- CA-25: QUANDO a suíte de testes roda ENTÃO testes novos DEVEM conferir o tamanho do chip, os valores e os limites dos três títulos, os tokens novos, os pesos dos papéis de texto e a seção nova do catálogo, e os testes que já existem DEVEM passar sem alteração. Cada teste novo de comportamento foi escrito depois da confirmação da regra e visto falhando antes da mudança. (RN-18)

## Critérios de sucesso

- Em tela de computador (1000px ou mais), os títulos têm o tamanho de hoje; em celular (360px), têm o mínimo; no meio, crescem com a largura, igual ao portfólio.
- O chip tem 12px e continua sem rolagem para os lados em palavra longa; os chips clicáveis não mudam.
- O kit tem a escala de peso, o espaçamento largo e a altura de linha de 1,5 como tokens, e os papéis de texto mantêm os pesos de hoje.
- Cada valor do portfólio tem uma conclusão registrada, com o motivo.
- O catálogo, a wiki e o histórico de mudanças mostram o que mudou.
- Typecheck, suíte completa, build e geração do catálogo passam ao fim de cada fase, os testes novos foram vistos falhando antes da mudança e nenhum teste existente foi alterado.

## Fora do escopo

- Área de toque, altura de linha e quebra de palavra longa do chip (dúvida 1).
- Deixar fluidos os títulos `h3`, `h4` ou outros estilos de texto: a issue cita só os três maiores.
- Trocar o peso 600 escrito direto no botão, no link de pular para o conteúdo e na tabela do Markdown pelo token novo: decisão da designer, fica para outra tarefa.
- Trocar os pesos, os espaçamentos e as alturas de linha dos papéis de texto por referência aos tokens novos: os papéis mantêm o valor de hoje (RN-14).
- Token para o peso 800 solto e para o fundo do rodapé (RN-10, RN-13).
- A variação em linha reta entre 360px e 1200px proposta na primeira versão desta especificação: muda o visual em relação ao portfólio e só entra se o usuário pedir (dúvida 5).
- Mostrar no catálogo os tokens de layout, movimento e degradê, que hoje não aparecem nele.
- Mudar o chip clicável (seleção de uma opção e filtro) e o esqueleto de chips.
- Mudar a versão do pacote ou publicar uma pré-versão nova.
- Enviar a wiki: o commit da wiki fica local e o Bruno envia depois do merge.

## Desenho

Contrato do arquivo de tokens (fixado na T2, antes das outras tarefas de código):

- Entram três grupos novos no nível de cima do arquivo de tokens, no mesmo formato de `spacing`, `radius` e `layout`: `fontWeight`, `letterSpacing` e `lineHeight`, cada um com uma lista `tokens` de tokens simples (`name`, `value`, `usage`). O `name` já vem completo, como nos grupos de espaço e raio.
- O tipo `DesignTokens` ganha os três grupos como opcionais. O gerador `buildTokensCss` escreve os três na raiz (`:root`), com `buildPlainDeclarations`, logo depois dos papéis de texto, e eles passam pela checagem de nome repetido que já existe. Nada muda nos temas nem no movimento reduzido.
- Nomes (seguem o padrão dos tokens gerados dos papéis de texto, `font-weight-<nome>`, `letter-spacing-<nome>` e `line-height-<nome>`, e não colidem com nenhum papel de hoje):

  | Token | Valor | Uso |
  | --- | --- | --- |
  | `font-weight-regular` | 400 | Peso de texto corrido. |
  | `font-weight-medium` | 500 | Peso de rótulos e controles. |
  | `font-weight-semibold` | 600 | Peso de botões e destaques. |
  | `font-weight-bold` | 700 | Peso de títulos. |
  | `letter-spacing-wide` | 0.1em | Espaçamento largo de rótulos em caixa alta. |
  | `line-height-tight` | 1.5 | Altura de linha de textos compactos. |

  O kit não tem hoje nenhum token solto de altura de linha (os de 1,5 são os dos papéis `body-sm`, `caption`, `label` e `chip`), por isso `line-height-tight` é novo. Os nomes e os textos de uso estão aprovados (dúvida 4).
- Catálogo: uma seção nova, "Escala de texto", depois de "Tipografia", lista os três grupos. Cada linha traz o nome com `--`, o valor, um exemplo de texto com a propriedade aplicada por `var(--<nome>)` e o uso, com os textos escapados como nas outras seções. A seção some quando os três grupos estão vazios, como as outras.
- Títulos: só o `fontSize` de `display`, `h1` e `h2` muda no grupo "Titulos", para `clamp(2.5rem, 6vw, 3.5rem)`, `clamp(1.875rem, 4vw, 2.5rem)` e `clamp(1.5rem, 3vw, 1.75rem)`. Não há mudança no gerador nem nos estilos que usam `var(--font-size-…)`.
- Legibilidade com zoom: o mínimo e o máximo estão em `rem` e crescem com o zoom; o termo do meio depende da largura em pixels de CSS, que diminui com o zoom. Com zoom de 200%, o título nunca fica abaixo do mínimo e sempre fica maior que com 100%, mas, numa tela de 1200px, fica com 143% (`display`), 150% (`h1`) e 171% (`h2`) do tamanho de 100%. O dobro do tamanho é alcançado com zoom do navegador de cerca de 280% (`display`), 267% (`h1`) e 233% (`h2`), dentro do limite de zoom dos navegadores (500%). A condição testável é o máximo ser no máximo 2,5 vezes o mínimo (hoje 1,4, 1,33 e 1,17), e a verificação com zoom de 200% é manual.

## Plano de execução

T1 só lê o portfólio e roda ao mesmo tempo que tudo. T2 fixa o contrato dos grupos novos (formato do arquivo, gerador e tipo). Depois dela, o catálogo (T3) e os valores no arquivo de tokens (T4) mexem em arquivos diferentes e rodam em paralelo. T4, T5 e T6 mexem no mesmo arquivo de tokens e no mesmo arquivo de teste, e o stage do git é compartilhado: rodam em sequência, e cada uma só começa depois do commit da anterior. T7 (histórico de mudanças) e T8 (wiki, em outro repositório) descrevem o que foi entregue. Nenhuma tarefa toca em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

A regra confirmada vem antes do teste: os títulos e os tokens foram decididos pela designer, e o chip, a descrição do catálogo e os nomes dos tokens seguem a recomendação aprovada (dúvidas 1 a 4). Nenhuma tarefa espera resposta.

Cada tarefa de código vira um único commit com teste e mudança juntos (`Feat :sparkles: [#59] ...`): o teste é escrito primeiro e visto falhando antes da mudança. Nunca escrever comentários no código (regra do usuário), nem no CSS, nem no JSON, nem nos testes.

- Fase 1 (paralelo): T1 [P] e T2 [P]
  - Gate de fase: `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog`.
- Fase 2 (paralelo, após T2): T3 [P] ao lado da sequência T4 [P] → T5 → T6
  - Gate de fase: o mesmo da fase 1.
- Fase 3 (paralelo, após a fase 2): T7 [P] e T8 [P]
  - Gate de fase: o mesmo da fase 1, mais a releitura da wiki no clone.
- Fase 4: T9 (gate final, antes do reviewer)

Os gates de fase são as mesmas checagens do CI, rodadas uma vez ao fim de cada fase e não a cada commit. O projeto não tem linter nem formatador configurados. A checagem de tipos é rápida e fica no gate de cada tarefa de código.

## Tarefas

### T1 [P] Conferir o levantamento do portfólio

- **O quê:** conferir, no momento da implementação, as contagens de uso no portfólio registradas no "Objetivo" e relatar qualquer diferença.
- **Onde:** leitura dos estilos do frontend do portfólio (`/home/felipe/pessoal/portfolio/frontend/src/styles`, arquivo global e estilos de componentes e páginas). Nenhum arquivo é alterado.
- **Dev:** dev-frontend
- **Depende de:** nada
- **Reaproveita:** a tabela do levantamento no "Objetivo".
- **Atende:** RN-08, RN-09; CA-20
- **Pronto quando:**
  - Para cada valor da tabela (pesos 400 a 800, espaçamento largo, altura de linha e fundo do rodapé), o relato confirma o valor no arquivo global e o número de arquivos que usam `var(--<nome>)`, ou aponta a diferença.
  - Se alguma diferença mudar uma conclusão (por exemplo, um valor com mais de um uso passar a ter um só), o dev para e relata, sem mudar o escopo por conta própria.
  - O dev relata à orchestrator, que repassa ao sdd para registrar; o dev não edita a especificação.
  - Sem commit: a tarefa não altera arquivos.
- **Teste:** nenhum (levantamento).
- **Gate:** relato completo dos oito valores. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** feita (sem commit: não muda código; levantamento do portfólio conferido pela orchestrator e pela designer Rika, com as conclusões da tabela do "Objetivo").

### T2 [P] Contrato dos grupos de peso, espaçamento e altura de linha

- **O quê:** fazer o gerador de tokens aceitar os grupos `fontWeight`, `letterSpacing` e `lineHeight` e escrevê-los na raiz, com testes.
- **Onde:** `src/tokens/types/DesignTokens.ts`, `src/tokens/buildTokensCss.ts` e `src/tokens/test/buildTokensCss.test.ts`.
- **Dev:** dev-frontend
- **Depende de:** nada
- **Reaproveita:** o tipo `PlainToken`, a função `buildPlainDeclarations` e a checagem `assertUniqueNames` do gerador; o fixture `createTokens` e o `blockOf` de `buildTokensCss.test.ts`.
- **Atende:** RN-10, RN-11, RN-12; CA-13 a CA-15, CA-18, CA-25
- **Pronto quando:**
  - Os três grupos entram em `DesignTokens` como opcionais, no formato `{ tokens: PlainToken[] }`, e o gerador os escreve no bloco `:root`, logo depois dos papéis de texto.
  - Testes novos em `buildTokensCss.test.ts`, com dados de exemplo próprios (não o arquivo real), vistos falhando antes da mudança: "escreve os tokens soltos de peso, espaçamento de letra e altura de linha na raiz"; "não repete os tokens soltos no tema escuro"; "falha quando um token solto repete o nome de um token de papel de texto" (por exemplo, `font-weight-h1` no grupo de peso e o papel `h1`).
  - Os testes existentes do gerador e de `scripts/test/buildTokens.test.ts` passam sem alteração.
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "escreve os tokens soltos de peso, espaçamento de letra e altura de linha na raiz" (hoje o gerador ignora esses grupos).
- **Gate:** `npm run typecheck` e `node --test src/tokens/test/buildTokensCss.test.ts scripts/test/buildTokens.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** feita (commit 74f96ba; vistos falhando antes: "escreve os tokens soltos de peso, espaçamento de letra e altura de linha na raiz", "escreve os tokens soltos depois dos papéis de texto" e "falha quando um token solto repete o nome de um token de papel de texto"; gate verde (typecheck, 851 testes node, 900 testes vitest, build, catálogo e conferência do pacote)).

### T3 [P] Seção "Escala de texto" no catálogo

- **O quê:** mostrar no catálogo os tokens dos três grupos novos, com nome, valor, exemplo e uso.
- **Onde:** `src/catalog/buildCatalogHtml.ts`, `src/catalog/catalog.css` e `src/catalog/test/buildCatalogHtml.test.ts`.
- **Dev:** dev-frontend
- **Depende de:** T2 (contrato dos grupos)
- **Reaproveita:** o padrão de `renderSpacing` e `renderRadius` (seção que some quando vazia, `escapeHtml` em todo texto vindo dos tokens) e as classes `catalog-section-title`, `catalog-specimen-meta` e `catalog-token-usage`.
- **Atende:** RN-16; CA-21, CA-22, CA-25
- **Pronto quando:**
  - A seção "Escala de texto" aparece depois de "Tipografia", com uma linha por token: `--<nome> · <valor>`, um exemplo de texto com `font-weight`, `letter-spacing` ou `line-height` aplicado por `var(--<nome>)` e o uso.
  - Testes novos, com dados de exemplo próprios, vistos falhando antes: "mostra os tokens soltos de peso, espaçamento e altura de linha com nome, valor e uso"; "aplica o token ao exemplo por var()"; "não mostra a seção quando os três grupos estão vazios"; "escapa o nome, o valor e o uso dos tokens soltos" (no modelo do teste de injeção que já existe).
  - Os testes existentes do catálogo e `scripts/test/buildCatalog.test.ts` passam sem alteração.
  - Verificação manual no catálogo (`npm run catalog`): em 360px a seção nova não causa rolagem para os lados; em 1280px as seções que já existiam continuam como antes.
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "mostra os tokens soltos de peso, espaçamento e altura de linha com nome, valor e uso".
- **Gate:** `npm run typecheck` e `node --test src/catalog/test/buildCatalogHtml.test.ts scripts/test/buildCatalog.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** feita (commit 3a66dba; seção "Escala de texto"; 5 testes novos vistos falhando antes; gate verde (typecheck, 851 testes node, 900 testes vitest, build, catálogo e conferência do pacote)).

### T4 [P] Tokens de peso, espaçamento largo e altura de linha

- **O quê:** acrescentar ao arquivo de tokens os seis tokens soltos do "Desenho" e testar os valores e os pesos dos papéis de texto.
- **Onde:** `tokens/tokens.json` (grupos novos `fontWeight`, `letterSpacing` e `lineHeight`) e `src/tokens/test/tokensValues.test.ts` (bloco `describe` novo de tipografia).
- **Dev:** dev-frontend
- **Depende de:** T2 (contrato dos grupos)
- **Reaproveita:** os auxiliares `rootBlock`, `blockOf` e `declaration` de `tokensValues.test.ts`; a tabela de nomes, valores e usos do "Desenho".
- **Atende:** RN-08, RN-10 a RN-15, RN-18; CA-13 a CA-17, CA-19, CA-25
- **Pronto quando:**
  - Os seis tokens entram com os nomes, valores e usos da tabela do "Desenho" (aprovados na dúvida 4).
  - Testes novos, vistos falhando antes: um por token, conferindo a declaração no `:root` (por exemplo, `--font-weight-semibold: 600;`, `--letter-spacing-wide: 0.1em;`, `--line-height-tight: 1.5;`); "não entra token para o peso 800 solto nem para o fundo do rodapé" (nenhuma declaração `--font-weight-black` e nenhuma com `footer`); "os tokens soltos não mudam no tema escuro".
  - Teste de proteção "cada papel de texto mantém o peso de hoje", com a tabela do CA-17, e "o espaçamento do label continua 0,08em". Estes passam desde o início, porque protegem o que já existe, e não contam como o teste que falha primeiro.
  - O botão, o link de pular para o conteúdo e a tabela do Markdown continuam com `font-weight: 600` escrito direto; nenhum arquivo de estilo muda.
  - Os testes existentes passam sem alteração, inclusive "não entra token de fundo da marca além da faixa escura que já existe".
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "o peso semibold vale 600" (hoje o token não existe).
- **Gate:** `npm run typecheck` e `node --test src/tokens/test/tokensValues.test.ts src/tokens/test/buildTokensCss.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** economico
- **Status:** feita (commit 5785c57; vistos falhando antes: os testes de valor de cada token, como "o token font-weight-semibold vale 600", e "cada token solto tem um texto de uso"; gate verde (typecheck, 851 testes node, 900 testes vitest, build, catálogo e conferência do pacote)).

### T5 Texto do chip em 0,75rem

- **O quê:** trocar o tamanho do estilo `chip` no arquivo de tokens de 0,6875rem para 0,75rem, com teste.
- **Onde:** `tokens/tokens.json` (estilo `chip` do grupo "Rotulos") e `src/tokens/test/tokensValues.test.ts` (o bloco de tipografia criado em T4).
- **Dev:** dev-frontend
- **Depende de:** T4 (mesmos arquivos; começa só depois do commit de T4)
- **Reaproveita:** o bloco de tipografia de T4; o gerador sem mudança.
- **Atende:** RN-01, RN-02, RN-18; CA-01 a CA-04, CA-25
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
- **Status:** feita (commit ff0bae6; visto falhando antes: "o chip tem o texto em 0,75rem"; gate verde (typecheck, 851 testes node, 900 testes vitest, build, catálogo e conferência do pacote)).

### T6 Títulos display, h1 e h2 fluidos

- **O quê:** trocar o tamanho de `display`, `h1` e `h2` no arquivo de tokens pelos `clamp()` do portfólio, com testes do valor e dos limites.
- **Onde:** `tokens/tokens.json` (estilos `display`, `h1` e `h2` do grupo "Titulos") e `src/tokens/test/tokensValues.test.ts` (o bloco de tipografia).
- **Dev:** dev-frontend
- **Depende de:** T5 (mesmos arquivos; começa só depois do commit de T5)
- **Reaproveita:** o bloco de tipografia de T4; o padrão de `clamp()` já usado em `pad-page` e `pad-card`; o gerador sem mudança. Os consumidores (`base.css`, `markdown.css`, `.uk-section__title` em `components.css`, `catalog.css` e o exemplo de tipografia do catálogo) já usam `var(--font-size-…)` e não mudam.
- **Atende:** RN-03 a RN-07, RN-18; CA-05 a CA-12, CA-21, CA-22, CA-25
- **Pronto quando:**
  - Os valores são exatamente `display`: `clamp(2.5rem, 6vw, 3.5rem)`, `h1`: `clamp(1.875rem, 4vw, 2.5rem)` e `h2`: `clamp(1.5rem, 3vw, 1.75rem)`, iguais aos do portfólio.
  - `lineHeight`, `fontWeight`, `letterSpacing` e `usage` dos três estilos ficam iguais. `h3`, `h4` e os demais estilos não mudam.
  - Testes novos, vistos falhando antes da troca:
    - "o título X varia de MIN a MAX com a largura da tela": confere a declaração exata `--font-size-X: clamp(...)` no bloco `:root`, para `display`, `h1` e `h2`.
    - "o título X fica no mínimo, cresce e para no máximo nos pontos certos": lê o mínimo, o termo em `vw` e o máximo da declaração gerada, calcula o tamanho (base de 16px) em 320px, 360px, nos pontos da tabela do CA-07, em 1200px e em 1920px, e confere com tolerância de 0,05px.
    - "o máximo do título X é no máximo 2,5 vezes o mínimo".
  - Os testes existentes passam sem alteração, inclusive `buildTokensCss.test.ts` e `buildCatalogHtml.test.ts` (usam dados de exemplo próprios com 2,5rem) e `sectionStyle.test.ts`.
  - Verificação manual no catálogo (`npm run catalog`), nas larguras 360px, 800px e 1280px: os exemplos de `display`, `h1` e `h2` mostram o mínimo, um tamanho intermediário (no `display`) e o máximo; em 1280px a tela fica igual à de hoje; em 360px não há rolagem para os lados, inclusive na linha de descrição que mostra o `clamp()`; com zoom de 200%, os títulos ficam maiores e sem rolagem para os lados.
  - Se a linha de descrição com o `clamp()` causar rolagem para os lados em 360px, o dev para e relata, sem mudar o catálogo por conta própria (dúvida 3).
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "o título display varia de 2,5rem a 3,5rem com a largura da tela" (hoje o valor é fixo em 3,5rem).
- **Gate:** `npm run typecheck` e `node --test src/tokens/test/tokensValues.test.ts src/tokens/test/buildTokensCss.test.ts src/catalog/test/buildCatalogHtml.test.ts src/styles/test/sectionStyle.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** feita (commit af86f16, com o ajuste do teste da razão no commit bcacd96, que passa a ler o máximo e o mínimo do valor gerado; vistos falhando antes: a declaração exata e os pontos em 320px, 360px, da tabela do CA-07, 1200px e 1920px de `display`, `h1` e `h2`; gate verde (typecheck, 851 testes node, 900 testes vitest, build, catálogo e conferência do pacote)). Desvio: o teste existente "guarda todos os tamanhos de texto em rem" de `buildTokensCss.test.ts` foi alterado de forma explícita para aceitar `rem` fixo ou `clamp()` com mínimo e máximo em `rem`. A regra de tamanhos em `rem` foi mantida e ficou mais estrita; o Pronto quando previa os testes existentes sem alteração, e o reviewer deve conferir essa mudança.

### T7 [P] Linha no histórico de mudanças

- **O quê:** acrescentar ao histórico de mudanças uma linha que diz o que o kit ganha com esta tarefa.
- **Onde:** `CHANGELOG.md` (raiz do repositório).
- **Dev:** dev-frontend
- **Depende de:** T3, T4, T5 e T6 (o histórico descreve o que foi entregue)
- **Reaproveita:** o formato da entrada `1.1.0-rc.1` (lista com frases curtas, sem caminhos de arquivo nem código).
- **Atende:** RN-17; CA-24
- **Pronto quando:**
  - A seção "Não publicado", no topo, antes da `1.1.0-rc.1` (criada aqui se ainda não existir na branch, ou a mesma que a #55 e outras issues também usam), recebe uma lista curta (dúvida 6): os títulos `display`, `h1` e `h2` variam com a largura da tela; o chip passa a ter o texto em 12px; entram os tokens de peso (400 a 700), de espaçamento largo de letra e de altura de linha de 1,5.
  - A entrada `1.1.0-rc.1` não muda, e o teste "tem a entrada da versão do pacote" de `scripts/test/packageDocs.test.ts` continua passando sem alteração. A versão do pacote não muda.
  - Gate verde.
- **Teste:** nenhum novo (só documentação; o teste existente do histórico protege a entrada da versão).
- **Gate:** `node --test scripts/test/packageDocs.test.ts`. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** feita (commit 9341351, linha na seção "Não publicado" do histórico; gate verde (typecheck, 851 testes node, 900 testes vitest, build, catálogo e conferência do pacote)).

### T8 [P] Wiki com os valores e os tokens novos

- **O quê:** atualizar a wiki com o chip em 12px, os títulos fluidos, os tokens novos e as conclusões sobre os valores do portfólio.
- **Onde:** `/home/felipe/pessoal/ui-kit.wiki-clone/Fundamentos-Tipografia.md`, `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-Chip.md` e `/home/felipe/pessoal/ui-kit.wiki-clone/Roadmap-do-pacote-npm.md`, só no clone.
- **Dev:** dev-frontend
- **Depende de:** T3, T4, T5 e T6 (a wiki descreve o que foi entregue)
- **Reaproveita:** a tabela de tipografia e a frase "Os três maiores são fluidos por `clamp()`" de `Fundamentos-Tipografia.md`.
- **Atende:** RN-09, RN-13, RN-16; CA-20, CA-23
- **Pronto quando:**
  - `Fundamentos-Tipografia.md`: a frase sobre o arquivo de tokens deixa de dizer que `display` vale `3.5rem` e passa a dizer que os três maiores estão em `clamp()`, com o valor de cada um e a largura em que chegam ao mínimo e ao máximo (tabela do CA-07); a tabela mostra o chip com 12px; uma seção nova, "Escala de texto", lista os seis tokens soltos com valor e uso, diz que os papéis de texto mantêm os pesos próprios e registra as conclusões: o peso 800 solto não entra (os títulos de destaque usam o peso do `display`) e o fundo do rodapé fica no portfólio por ter um uso só.
  - `Componente-Chip.md`: "Fonte mono por padrão, 12px".
  - `Roadmap-do-pacote-npm.md`: a pergunta "Títulos fluidos... qual é a fórmula?" passa a respondida, com a regra do portfólio e a referência à issue #59.
  - Antes de editar, `git pull --rebase` no clone. Commit local só dos arquivos alterados, com caminhos explícitos (`git commit -m "Docs :bulb: [#59] ..." -- Fundamentos-Tipografia.md Componente-Chip.md Roadmap-do-pacote-npm.md`), sem push: o Bruno envia depois do merge.
  - `git show --stat HEAD` no clone mostra só esses arquivos.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das páginas conferindo os pontos acima e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** feita (commit local ab297d7 no clone da wiki, sem push; o clone está 3 commits à frente da origem, com os da #55 e da #58, para o Bruno enviar depois do merge).

### T9 Gate final

- **O quê:** rodar as checagens completas do projeto, as mesmas do CI, depois de T2 a T8 e antes do reviewer.
- **Onde:** worktree da tarefa.
- **Dev:** dev-frontend
- **Depende de:** T1 a T8
- **Reaproveita:** os comandos do `package.json` e do CI.
- **Atende:** critérios de sucesso
- **Pronto quando:** `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog` passam, com a contagem de testes registrada.
- **Teste:** nenhum novo.
- **Gate:** `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog`.
- **Modelo:** economico
- **Status:** feita (gate final no HEAD bcacd96: gate verde (typecheck, 852 testes node, 900 testes vitest, build, catálogo e conferência do pacote)).

## Dúvidas

Em aberto, para o usuário:

5. **Fórmula em linha reta (PROPOSTA para o usuário, não aplicada):** a primeira versão desta especificação propunha a variação em linha reta entre 360px e 1200px (`display`: `clamp(2.5rem, 2.071rem + 1.905vw, 3.5rem)`, `h1`: `clamp(1.875rem, 1.607rem + 1.19vw, 2.5rem)`, `h2`: `clamp(1.5rem, 1.393rem + 0.476vw, 1.75rem)`). Ela não é aplicada: a regra é o visual igual ao do portfólio. Muda o visual e só entra se o usuário pedir, em outra tarefa. Não bloqueia.

Resolvidas pela recomendação (aprovadas pela orchestrator, pela instrução do usuário de seguir o recomendado; a designer Rika ainda não respondeu e, se divergir depois, o ajuste entra em commit novo):

1. **Chip:** a mudança é só o tamanho do texto, de 0,6875rem para 0,75rem, sem mexer em área de toque, altura de linha nem quebra de palavra longa. O Chip não é clicável e não tem altura mínima de toque; "área de toque suficiente" vale como "os chips clicáveis continuam com a altura mínima de toque de hoje e nada muda neles" (RN-01, RN-02).
2. **Chip igual ao rótulo:** o `chip` continua um estilo próprio, mesmo ficando idêntico ao `label`. Os textos do catálogo que usam o tamanho do chip também crescem para 12px (RN-02).
3. **Descrição no catálogo:** a linha de descrição de cada exemplo de tipografia mostra o tamanho como está nos tokens, inclusive o `clamp()` dos títulos, sem mudar o catálogo.
4. **Nomes e usos dos tokens novos:** ficam `font-weight-regular`, `font-weight-medium`, `font-weight-semibold`, `font-weight-bold`, `letter-spacing-wide` e `line-height-tight`, com os textos de uso da tabela do "Desenho".

Respondidas (registradas):

- **Títulos:** visual igual ao do portfólio, com `clamp(2.5rem, 6vw, 3.5rem)`, `clamp(1.875rem, 4vw, 2.5rem)` e `clamp(1.5rem, 3vw, 1.75rem)`, sem a variação em linha reta (designer Rika; RN-03, RN-05).
- **Onde olhar no portfólio:** nos estilos do frontend do portfólio; levantamento no "Objetivo" (designer Rika e orchestrator).
- **Tokens:** entram a escala de peso de 400 a 700, o espaçamento largo e a altura de linha de 1,5; o peso 800 solto não entra; o fundo do rodapé fica local; os papéis de texto mantêm os pesos; os componentes do kit que escrevem o valor direto não mudam nesta tarefa (designer Rika, Q-RI-11; RN-08 a RN-15).
- **Espaçamento e fundo que o kit já tem:** o espaçamento largo do portfólio é 0,1em, diferente dos 0,08em do `label`, por isso entra como token novo; o fundo do rodapé fica local, sem token novo (designer Rika).
- **Histórico de mudanças:** entra uma linha descrevendo o que o kit ganha (usuário, pela instrução de seguir o recomendado; RN-17).
- **Título da seção no histórico (dúvida 6):** a linha entra na seção "Não publicado", no topo, que também vai receber as linhas da #55 e de outras issues da próxima pré-versão. Os conflitos entre as branches nessa seção são só de soma de linhas: ao atualizar a branch, manter as linhas das outras issues e acrescentar a desta (orchestrator, confirmado).
