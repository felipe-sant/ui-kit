# Palavra longa em botão e chip e borda do botão secundário

> Status: resolvida
> Tipo: bug
> Tamanho: pequena
> Branch: fix/22-palavra-longa-em-botao-e-chip
> Criada em: 2026-12-04

Esta especificação cobre duas issues: #22 (palavra longa em botão e chip) e #24 (borda do botão secundário). O tamanho é pequeno, mas as seções de bug, o plano com gate de fase e as dúvidas foram mantidos a pedido da orchestrator.

## Objetivo

- **#22:** um texto longo sem espaços dentro de um botão ou de um chip deixa de estourar a tela. A palavra quebra e o elemento fica limitado ao espaço do elemento em volta.
- **#24:** a borda do botão secundário e a do botão de tema do catálogo visual passam a usar a cor de borda própria de controles, que tem contraste suficiente com o fundo da página nos dois temas. As descrições de uso das duas cores de borda e a wiki passam a dizer isso.

## Comportamento observado

- **#22:** em uma tela de 360 px, um texto de cerca de 100 caracteres sem espaços faz o botão chegar a 964 px de largura. A página ganha rolagem para os lados. O chip tem o mesmo problema. Fonte: issue #22.
- **#24:** a borda do botão secundário usa a cor de borda forte, que é decorativa. No tema claro ela tem contraste de 1,76:1 com o fundo da página, abaixo do mínimo de 3:1 para identificar o limite de um controle. O botão de tema do catálogo visual usa a mesma cor. Fonte: issue #24, conferido com os valores atuais dos tokens.

## Comportamento esperado

- **#22:** a palavra longa quebra em mais de uma linha e o botão ou o chip nunca fica mais largo que o espaço do elemento em volta. Não aparece rolagem para os lados.
- **#24:** a borda do botão secundário e a do botão de tema do catálogo usam a cor de borda de controle e têm pelo menos 3:1 de contraste com o fundo da página nos dois temas.

## Impacto

- **#22:** em celulares pequenos a página fica maior que a tela, e o texto é cortado ou exige rolagem para os lados. Quebra o uso em telas estreitas e com leitura ampliada.
- **#24:** pessoas com baixa visão podem não enxergar onde o botão secundário começa e termina no tema claro.

## Como reproduzir

- **#22:** em uma tela de 360 px de largura, mostre um botão (de qualquer variação) ou um chip com um texto de cerca de 100 caracteres sem espaços. O botão passa de 900 px e a página rola para os lados.
- **#24:** no tema claro, mostre um botão secundário sobre o fundo da página e meça o contraste entre a cor da borda e o fundo.

## Evidência

Valores medidos nos tokens atuais, com a mesma fórmula de contraste do teste de tokens que já existe:

| Cor da borda | Fundo | Claro | Escuro |
| --- | --- | --- | --- |
| Borda forte (usada hoje) | Fundo da página | 1,76:1 | 3,04:1 |
| Borda de controle (nova) | Fundo da página | 4,22:1 | 3,27:1 |
| Borda de controle (nova) | Superfície elevada | 3,90:1 | 2,89:1 |

- #22: a largura de 964 px vem da issue. Não foi reproduzida nesta especificação, porque a medida depende de um navegador de verdade.

## Causa suspeita

Hipótese, não confirmada:

- **#22:** botão e chip são caixas que crescem com o conteúdo e não permitem quebrar uma palavra no meio, nem limitam a própria largura ao espaço disponível.
- **#24:** o botão secundário foi ligado à borda forte (decorativa) em vez da borda de controle. A regra de design na wiki e a descrição de uso dos tokens fixam essa escolha.

## Regras

- **RN-01** Palavra longa sem espaços em botão e chip quebra, e a largura fica limitada ao espaço do elemento em volta. Fonte: issue #22 e orchestrator.
- **RN-02** O tamanho da fonte e o visual do botão e do chip não mudam. Fonte: orchestrator.
- **RN-03** A borda do botão secundário usa a cor de borda de controle, com pelo menos 3:1 de contraste com o fundo da página nos dois temas (WCAG 1.4.11). Fonte: issue #24 e orchestrator.
- **RN-04** O mínimo de 3:1 vale só sobre o fundo da página. O caso da superfície elevada no escuro (2,89:1) não bloqueia esta correção e vira observação na descrição do pull request. Fonte: product-owner (resposta P-02).
- **RN-05** No hover, o botão secundário muda só o fundo e o texto. A borda é a mesma no estado normal e no hover. Fonte: product-owner (resposta P-01).
- **RN-06** O botão de tema do catálogo visual também passa a usar a borda de controle. Fonte: product-owner (resposta P-04).
- **RN-07** A descrição de uso da borda forte passa a dizer que ela é decorativa. A da borda de controle passa a dizer que ela é a borda dos controles, incluindo o botão secundário. Fonte: product-owner (resposta P-03).
- **RN-08** As páginas da wiki sobre o botão, sobre espaço e forma, sobre cor e de pontos a revisar passam a dizer que o botão secundário usa a borda de controle. Fonte: issue #24 e usuário (aprovação da página de pontos a revisar).
- **RN-09** O texto do chip em 11 px fica como está. Fonte: usuário.
- **RN-10** Numa linha de chips sem quebra de linha, o chip com palavra longa é o único que cede: a palavra quebra dentro dele e a largura dele fica limitada ao que sobra da linha. Os chips curtos vizinhos mantêm a largura do próprio texto, em uma linha só. Em uma tela de 360 px não há rolagem para os lados e todos os chips ficam visíveis. Um chip conta como curto até 6rem de largura (cerca de 14 a 16 caracteres). A correção vale só no Chrome e no Edge; no Firefox e no Safari continua o comportamento anterior, em que os chips curtos também podem ser espremidos. Fonte: usuário (correção de achado do QA; limite de 6rem e suporte só no Chrome e no Edge aceitos pelo usuário).

## Critérios de aceite

#22, palavra longa:

- **CA-01** QUANDO um botão recebe um texto de cerca de 100 caracteres sem espaços em uma tela de 360 px ENTÃO o sistema DEVE quebrar o texto em mais de uma linha, sem rolagem para os lados e sem o botão passar da largura da tela. Cobre RN-01. Verificação: QA em navegador de verdade (o ambiente de teste automático não calcula tamanhos).
- **CA-02** QUANDO um chip recebe o mesmo texto na mesma tela ENTÃO o sistema DEVE se comportar como no CA-01. Cobre RN-01. Verificação: QA em navegador.
- **CA-03** QUANDO as regras de estilo do botão e do chip são conferidas ENTÃO o sistema DEVE ter, nas duas, a permissão de quebrar palavras longas e o limite de largura ao espaço disponível. Cobre RN-01. Verificação: teste automático, escrito antes da correção, para o botão e para o chip.
- **CA-04** QUANDO o botão tem um ícone e um texto longo sem espaços ENTÃO o sistema DEVE quebrar só o texto, e o ícone DEVE manter o tamanho de hoje. Cobre RN-01 e RN-02.
- **CA-05** QUANDO o botão ocupa a largura toda e recebe um texto longo sem espaços ENTÃO o sistema DEVE manter a largura do elemento em volta e quebrar o texto. Cobre RN-01.
- **CA-06** QUANDO vários chips ficam lado a lado em uma linha e um deles tem texto longo sem espaços ENTÃO o sistema DEVE manter esse chip dentro do espaço do elemento em volta, sem rolagem para os lados. Cobre RN-01.
- **CA-07** QUANDO o botão e o chip têm um texto curto, em tela de computador ou de celular ENTÃO o sistema DEVE mostrá-los como antes: uma linha, mesmo tamanho, mesma fonte e mesmo visual. Cobre RN-02. Verificação: QA em navegador, comparando com a versão atual.

#24, borda dos controles:

- **CA-08** QUANDO o botão secundário é mostrado sobre o fundo da página, no tema claro e no escuro ENTÃO a borda DEVE ter pelo menos 3:1 de contraste com o fundo. Cobre RN-03 e RN-04. Verificação: teste automático que lê a cor que o botão secundário realmente usa e os valores reais dos tokens.
- **CA-09** QUANDO o botão secundário é mostrado ENTÃO a borda DEVE usar a cor de borda de controle, a mesma do campo de texto. Cobre RN-03.
- **CA-10** QUANDO o ponteiro passa sobre o botão secundário disponível ENTÃO o fundo e o texto DEVEM mudar como hoje, e a borda DEVE continuar a mesma do estado normal. Cobre RN-05.
- **CA-11** QUANDO o botão de tema do catálogo visual é mostrado sobre o fundo da página, no tema claro e no escuro ENTÃO a borda DEVE usar a cor de borda de controle e ter pelo menos 3:1 de contraste com o fundo. O estado escolhido do botão de tema continua como hoje. Cobre RN-04 e RN-06.
- **CA-12** QUANDO o catálogo visual mostra as cores de borda ENTÃO a descrição da borda forte DEVE dizer que ela é decorativa e não DEVE citar o botão secundário, e a da borda de controle DEVE dizer que ela é a borda dos controles, incluindo o botão secundário. Cobre RN-07.
- **CA-13** QUANDO as páginas da wiki sobre o botão, sobre espaço e forma, sobre cor e de pontos a revisar são lidas ENTÃO elas DEVEM dizer que o botão secundário usa a borda de controle, e nenhuma DEVE mais ligar a borda forte ao botão secundário como regra atual. Cobre RN-07 e RN-08.

#22, linha de chips (achado do QA):

- **CA-15** QUANDO uma linha de chips sem quebra de linha tem um chip do meio com cerca de 100 caracteres sem espaços e dois ou três chips curtos, em uma tela de 360 px ENTÃO cada chip curto DEVE manter a largura do próprio texto, em uma linha só. Cobre RN-10. Verificação: QA em navegador.
- **CA-16** QUANDO a mesma linha do CA-15 é mostrada ENTÃO o chip longo DEVE ocupar só o espaço que sobra da linha e quebrar a palavra, sem rolagem para os lados e com todos os chips visíveis. Cobre RN-01 e RN-10. Verificação: QA em navegador.
- **CA-17** QUANDO um chip com palavra longa aparece sem vizinhos ENTÃO ele DEVE se comportar como hoje (CA-02): quebra a palavra e fica dentro do espaço do elemento em volta. Cobre RN-01 e RN-10.
- **CA-18** QUANDO um chip curto aparece sozinho ENTÃO ele DEVE continuar como hoje: uma linha, mesma largura e mesmo visual. Cobre RN-02 e RN-10.
- **CA-19** QUANDO a correção da linha de chips é aplicada ENTÃO o botão NÃO DEVE mudar: os critérios CA-01, CA-04, CA-05 e CA-07 continuam valendo para ele. Cobre RN-02.

Geral:

- **CA-14** QUANDO a suíte inteira roda depois das correções ENTÃO todos os testes que passavam antes DEVEM continuar passando, e o build DEVE funcionar. Cobre RN-02 e RN-03.

## Fora do escopo

- Mudar o tamanho da fonte ou o visual do botão e do chip (orchestrator).
- O texto do chip em 11 px, que fica como está (decisão do usuário).
- Outros componentes com texto longo (IconButton, Badge, TextField): não fazem parte das issues.
- Trocar os valores das cores de borda: a correção só troca qual cor os botões usam e o texto de uso delas.
- O contraste sobre a superfície elevada no escuro (2,89:1): fica como observação no pull request (RN-04).
- Na linha de chips (RN-10): mudar o visual normal dos chips, criar rolagem para os lados só na linha, usar reticências para cortar o texto e tratar o caso em que todos os chips da linha são longos. Para esse último caso, a tarefa só registra o comportamento obtido.

## Achados

- QA (Gabi): o catálogo visual a 360 px já tinha rolagem para os lados antes desta correção. Não é causado por esta branch e virou a issue #29.

## Notas para a descrição do pull request

- O contraste da borda de controle sobre a superfície elevada no tema escuro é 2,89:1, abaixo de 3:1. Isso inclui o fundo do hover do botão secundário. Por decisão do product-owner, o mínimo vale só sobre o fundo da página, e este ponto não bloqueia.
- A issue #24 diz 3,28:1 no escuro para a borda atual. A medição com os tokens atuais deu 3,04:1 para a borda forte e 3,27:1 para a borda de controle.
- A correção da linha de chips (RN-10) vale só no Chrome e no Edge. No Firefox e no Safari o navegador ignora a regra nova e continua o comportamento anterior, em que os chips curtos também podem ser espremidos. Decisão do usuário.
- Observação do reviewer: em um espaço com menos de 6rem de largura, o limite mínimo do chip vence o limite máximo e o chip longo passa do espaço (caso raro). Um chip curto com mais de 6rem (cerca de 14 a 16 caracteres) pode encolher em uma linha apertada.
- Sugestão do reviewer aplicada no commit b499e4f (`Refactor :recycle: [#24] Valida o formato do valor do token no teste de contraste`): o auxiliar de contraste dos testes passou a validar o formato do valor do token, sem conversão forçada de tipo.

## Plano de execução

- Typecheck: medido em 0,21 s, não é lento. Fica no gate de cada tarefa.
- CI: o repositório não tem pasta de workflows, então não há CI. Não há linter nem formatador no `package.json`. Lint e formatação: não se aplicam.
- Comandos: `npm run typecheck`, `npm run test` (roda `test:node` e `test:components`) e `npm run build`.
- Linha de base (relatada pela orchestrator): typecheck limpo, 164 testes `node:test` e 136 Vitest passando.
- **Arquivo compartilhado:** T1 e T2 editam blocos diferentes de `src/styles/components.css`. Um commit com caminho leva o arquivo inteiro. Se rodarem ao mesmo tempo na mesma worktree: antes de editar e antes de commitar, rode `git diff HEAD -- src/styles/components.css` e confira que só há o seu bloco; edite o arquivo no fim da tarefa e commite em seguida; se houver mudança do outro dev, espere ele commitar. T4 e T5 mexem em arquivos só delas.

Fases:

- **Fase 1 (paralelo):** T1 [P], T2 [P], T4 [P] e T5 [P].
  - Gate de fase: `npm run build`, `npm run test` (suíte inteira) e `npm run typecheck`. Lint e formatação não se aplicam. Depois, revisão e QA em navegador (CA-01, CA-02, CA-04 a CA-07 e CA-10, nos dois temas, em 360 px e em tamanho de computador; CA-11 e CA-12 no catálogo visual).
- **Fase 2 (wiki, depois do commit da T2):** T3, com commit local no clone da wiki. O envio (push) só depois do aviso da orchestrator de que o reviewer aprovou.
  - Gate de fase: releitura das páginas alteradas e conferência dos links. Não é commit deste repositório.
- **Fase 3 (achado do QA, sequencial):** T6, que mexe na regra do chip em `src/styles/components.css`, já alterada pela T1.
  - Gate de fase: `npm run build`, `npm run test` (suíte inteira) e `npm run typecheck`. Lint e formatação não se aplicam. Depois, revisão e QA em navegador (CA-15 a CA-19, nos dois temas, em 360 px e em tamanho de computador).

## Tarefas

### T1 [P] Quebrar palavra longa no botão e no chip

- **O quê:** permitir que palavra longa sem espaços quebre no botão e no chip e limitar a largura deles ao espaço do elemento em volta.
- **Onde:** `src/styles/components.css` (regras `.uk-button` e `.uk-chip`), teste novo em `src/styles/test/` (por exemplo, `longWord.test.ts`). `src/components/Button.tsx` e `Chip.tsx` só se a correção exigir.
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** `findRules` e `removeMediaBlocks` de `src/styles/test/`, no modelo de `buttonMotion.test.ts` (`node:test` lendo o `components.css`).
- **Atende:** RN-01, RN-02, CA-01 a CA-07, CA-14.
- **Pronto quando:**
  - O teste confere, nas regras base `.uk-button` e `.uk-chip`, a quebra de palavra longa e o limite de largura (por exemplo `overflow-wrap: anywhere` e `max-width: 100%`, com `min-width: 0` se precisar).
  - Atenção: `overflow-wrap: break-word` não reduz a largura mínima de conteúdo dentro de caixa flexível (`inline-flex`), e o botão continuaria largo. Use um valor que reduza essa largura, como `anywhere`, ou prove em navegador que o escolhido funciona.
  - O ícone do botão não encolhe (CA-04) e o botão de largura toda continua com largura toda (CA-05).
  - Fonte, espaçamentos e cores não mudam (RN-02).
  - Commit: `Fix :bug: [#22] Quebra palavra longa no botão e no chip sem estourar a largura`.
- **Teste:** unitário (`node:test`). Escrito antes da correção, um para o botão e um para o chip. Deve falhar primeiro, por exemplo: "o botão permite quebrar palavra longa e limita a largura ao espaço em volta", com falha de asserção porque a regra `.uk-button` não tem a quebra. Registrar no status o nome do teste e a mensagem da falha como evidência.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm run test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit fa84e99; vermelho visto antes; gate de fase: typecheck ok, npm test com 173 node:test e 136 vitest passando, build ok).

### T2 [P] Trocar a borda do botão secundário pela borda de controle

- **O quê:** fazer o botão secundário usar a borda de controle, com teste de contraste nos dois temas a partir dos tokens reais.
- **Onde:** `src/styles/components.css` (regra `.uk-button--secondary`), teste novo em `src/styles/test/` (por exemplo, `secondaryButtonBorder.test.ts`).
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** os tokens reais (`#tokens/tokens.json`, importado como no `src/tokens/test/buildTokensCss.test.ts`); `findRules` e `extractMediaBlocks`; a fórmula de contraste (`luminanceOf` e `contrastBetween`), hoje privada em `buildTokensCss.test.ts`. Para manter a tarefa pequena, a proposta é repetir a fórmula no teste novo, sem mexer no teste de tokens; se T4 também precisar dela, o dev pode movê-la para um módulo comum de teste, desde que o teste de tokens continue igual em comportamento.
- **Atende:** RN-03, RN-04, RN-05, CA-08, CA-09, CA-10, CA-14.
- **Pronto quando:**
  - O teste lê no `components.css` qual cor de borda a regra `.uk-button--secondary` usa, busca esse token nos tokens reais e confere pelo menos 3:1 contra `bg-page` no claro e no escuro.
  - Um segundo teste confere que a cor usada é `border-control`.
  - Um terceiro teste confere que o hover do secundário (no bloco `(hover: hover)`) usa a mesma cor de borda do estado normal e segue mudando fundo e texto (RN-05).
  - Commit: `Fix :bug: [#24] Usa a borda de controle no botão secundário`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "a borda do botão secundário tem pelo menos 3:1 sobre o fundo da página nos dois temas", com falha de asserção no tema claro (1,76:1 com `border-strong`). Um teste que só mede `border-control` passaria já hoje e não serve como prova. Registrar no status o nome do teste e a mensagem da falha.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm run test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 5bb9ee2; vermelho visto antes; gate de fase: typecheck ok, npm test com 173 node:test e 136 vitest passando, build ok).

### T4 [P] Trocar a borda do botão de tema do catálogo pela borda de controle

- **O quê:** fazer o botão de tema do catálogo visual usar a borda de controle, com teste.
- **Onde:** `src/catalog/catalog.css` (regra `.catalog-theme-button`), teste novo em `src/catalog/test/` (por exemplo, `catalogThemeButton.test.ts`, `node:test`; o Vitest só pega arquivos `.test.tsx`).
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** `findRules` de `src/styles/test/`, os tokens reais e a mesma fórmula de contraste da T2.
- **Atende:** RN-04, RN-06, CA-11, CA-14.
- **Pronto quando:**
  - O teste lê no `catalog.css` qual cor de borda a regra base `.catalog-theme-button` usa, confere que é `border-control` e que ela tem pelo menos 3:1 contra `bg-page` no claro e no escuro.
  - A regra do estado escolhido (`[aria-pressed="true"]`) não muda.
  - O teste do comando do catálogo (`scripts/test/buildCatalog.test.ts`) continua passando.
  - Commit: `Fix :bug: [#24] Usa a borda de controle no botão de tema do catálogo`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o botão de tema do catálogo usa a borda de controle com pelo menos 3:1 sobre o fundo da página", com falha de asserção porque a regra usa `border-strong`. Registrar no status o nome do teste e a mensagem da falha.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm run test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 0de7ef4; vermelho visto antes; gate de fase: typecheck ok, npm test com 173 node:test e 136 vitest passando, build ok).

### T5 [P] Atualizar as descrições de uso das bordas forte e de controle

- **O quê:** trocar o texto de uso de `border-strong` (decorativa, sem citar o botão secundário) e de `border-control` (borda dos controles, incluindo o botão secundário).
- **Onde:** `tokens/tokens.json` (campo `usage` dos tokens `border-strong` e `border-control`; hoje "Borda de controle secundario (botao secundario). No escuro, 3:1 sobre bg-page." e "Borda de campo de texto e controle de formulario, 3:1 sobre bg-page."); teste em `src/tokens/test/buildTokensCss.test.ts`. O texto de uso não entra no `tokens.css` gerado; ele só aparece no catálogo visual, gerado na hora pelo comando do catálogo e não versionado. Nenhum teste atual depende desses dois textos (conferido).
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** o teste "o texto de uso do neutral-700 não diz mais que é o texto secundário", como modelo, e `findColorToken`. Manter o estilo atual dos textos de uso (sem acentos).
- **Atende:** RN-07, CA-12, CA-14.
- **Pronto quando:**
  - O texto de `border-strong` diz que ela é decorativa e não cita botão secundário. O texto de `border-control` diz que ela é a borda dos controles, incluindo o botão secundário, e mantém a menção a 3:1 sobre `bg-page`.
  - Os valores de cor não mudam.
  - Commit: `Fix :bug: [#24] Atualiza o uso das bordas forte e de controle nos tokens`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o texto de uso da borda forte não diz mais que é a borda do botão secundário", com falha de asserção pelo texto atual; e "o texto de uso da borda de controle cita o botão secundário". Registrar no status os nomes e as mensagens das falhas.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm run test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit d086cbf; vermelho visto antes; gate de fase: typecheck ok, npm test com 173 node:test e 136 vitest passando, build ok).

### T3 Atualizar a wiki com a borda de controle no botão secundário

- **O quê:** trocar a regra antiga nas quatro páginas da wiki.
- **Onde:** só no clone com git em `/home/felipe/pessoal/ui-kit.wiki-clone` (a pasta `/home/felipe/pessoal/ui-kit.wiki` não é git e deve ser ignorada). Páginas:
  - `Componente-Button.md`: a linha da variação secundária diz "borda `border-strong`" (linha 8). A linha do hover do secundário (54) diz "borda `border-control`" e deve deixar claro que a borda não muda no hover (RN-05).
  - `Fundamentos-Espaco-Forma-e-Elevacao.md`: a linha "Controle secundário | 1px em `border-strong`" (linha 41).
  - `Fundamentos-Cor.md`: a linha do token `border-strong`, que diz "Botão secundário" (linha 30), passa a dizer que ela é decorativa; a linha de `border-control` (31), que diz só "Campo de texto", passa a citar os controles, incluindo o botão secundário (mesmo sentido da T5).
  - `Pontos-a-revisar.md`: o texto que liga o botão secundário à borda forte (linhas 15 a 19) ganha a informação de que, desde a #24, o botão secundário usa a borda de controle.
  - Se `Fundamentos-Movimento-e-Estados.md` (linha 35, hover do secundário) contradisser a RN-05, ajustar no mesmo sentido.
- **Dev:** quem a orchestrator indicar.
- **Depende de:** T2 commitada. Edição aprovada pela orchestrator.
- **Reaproveita:** o texto atual das páginas.
- **Atende:** RN-07, RN-08, CA-13.
- **Pronto quando:** as páginas listadas não ligam mais a borda forte ao botão secundário como regra atual e dizem que ele usa a borda de controle; os links continuam funcionando; commit local no clone da wiki, no padrão de commits (`Docs :bulb: [#24] ...`). O envio (push) só acontece depois do aviso da orchestrator de que o reviewer aprovou.
- **Teste:** nenhum (documentação).
- **Gate:** releitura das páginas e conferência dos links.
- **Modelo:** economico.
- **Status:** feita (commit local 771cb8c no clone da wiki, 5 páginas, e commit local 8b6d0ae, `Docs :bulb: [#24] Põe no passado o efeito descrito em Pontos a revisar`; sem push; o envio espera a aprovação do reviewer).

### T6 Na linha de chips, só o chip com palavra longa cede

- **O quê:** numa linha de chips sem quebra de linha, fazer só o chip com palavra longa encolher e quebrar a palavra, mantendo os chips curtos com a largura do próprio texto.
- **Onde:** `src/styles/components.css` (regra `.uk-chip`), teste em `src/styles/test/` (no `longWord.test.ts` ou em um arquivo novo). `src/components/Chip.tsx` só se a correção exigir.
- **Dev:** dev-frontend.
- **Depende de:** T1 (commit fa84e99).
- **Reaproveita:** `longWord.test.ts`, `findRules` e `removeMediaBlocks`.
- **Atende:** RN-01, RN-02, RN-10; CA-15 a CA-19, CA-14.
- **Pronto quando:**
  - Os testes dos três casos, escritos antes da correção, passam: chip curto sozinho, chip longo sozinho e chip longo com chips curtos vizinhos.
  - A regra `.uk-button` não muda e os testes atuais do botão continuam passando.
  - Fonte, espaçamentos, cores e borda do chip não mudam (RN-02).
  - O comportamento obtido quando todos os chips da linha são longos fica registrado no status desta tarefa.
  - Commit: `Fix :bug: [#22] Faz só o chip com palavra longa ceder na linha de chips`.
- **Teste:** unitário (`node:test`), escrito antes da correção, com os três casos: curto sozinho, longo sozinho e longo com curtos. O ambiente de teste automático não calcula tamanhos, então os testes conferem as regras de estilo que produzem cada caso, e a medida real fica com o QA em navegador (CA-15 e CA-16). Deve falhar primeiro o caso "longo com curtos", porque hoje os chips curtos também podem encolher e quebrar o texto. Registrar no status o nome do teste e a mensagem da falha.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm run test`. Lint e formatação não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 5153621, de Bruno, com a mensagem `Fix :bug: [#22] Mantém a largura dos chips curtos numa linha com chip de palavra longa`, diferente da prevista no "Pronto quando").
  - Vermelho visto antes: "o chip curto não encolhe abaixo do próprio texto, e só o chip longo cede espaço na linha" falhou com a regra anterior do chip.
  - Correção: o chip ganhou uma largura mínima igual à do próprio texto, limitada a 6rem, só nos navegadores que suportam essa regra (Chrome e Edge).
  - Todos os chips longos: dividem o espaço igualmente, sem rolagem para os lados. No QA, dois chips longos ficaram com 168 px cada e 87 px de altura; com dois longos e um curto, 138, 138 e 51 px.
  - Gate: typecheck ok, 175 node:test e 136 Vitest passando, build ok.
  - QA (Gabi) passou CA-15 a CA-19. O reviewer (Fábio) aprovou os três commits do delta (5153621, b499e4f e 8b6d0ae), sem achado em aberto.

## Dúvidas

### Para o product-owner

Nenhuma. P-01 a P-04 foram respondidas e viraram as regras RN-04 a RN-07.

### Para o usuário

Nenhuma. A divergência dos números da issue (antiga U-01) virou nota para a descrição do pull request; a página de pontos a revisar (antiga U-02) foi aprovada na RN-08; as dependências (antiga U-03) já estão instaladas.
