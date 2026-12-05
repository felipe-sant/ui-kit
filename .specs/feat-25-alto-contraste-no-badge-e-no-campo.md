# Ponto do Badge e borda de erro do campo visíveis no modo de alto contraste

> Status: em-andamento
> Tipo: funcionalidade
> Tamanho: media
> Branch: feat/25-alto-contraste-no-badge-e-no-campo
> Criada em: 2026-12-04

Issue: #25

## Objetivo

No modo de alto contraste do sistema (por exemplo, os temas de contraste do Windows), o navegador troca as cores da página pelas cores escolhidas pela pessoa. Hoje, nesse modo, o ponto colorido do Badge some e a borda de erro do campo de texto fica igual à borda normal, então quem depende desse modo deixa de perceber o estado. A tarefa faz os dois continuarem visíveis nesse modo, usando as cores do sistema, sem mudar nada fora dele.

O que foi visto no código hoje (evidência, não suposição):

- O ponto do Badge é pintado só com a cor de fundo, igual à cor do texto. No alto contraste o navegador troca a cor de fundo pela cor de fundo do sistema, e o ponto fica da mesma cor do fundo, ou seja, some.
- A borda de erro do campo só muda a cor da borda. No alto contraste o navegador pinta todas as bordas com a mesma cor do sistema, então a única diferença entre o campo normal e o campo com erro (a cor) desaparece.

## Regras

- RN-01: No modo de alto contraste do sistema, o ponto do Badge continua visível nas três variações (sucesso, aviso e erro). (product-owner, Rika; issue #25)
- RN-02: No modo de alto contraste do sistema, o campo de texto com erro mostra uma borda de erro perceptível, diferente da borda do campo sem erro. Vale para o campo de uma linha e para a área de texto de várias linhas. (product-owner, Rika; issue #25)
- RN-03: Nesse modo, o ponto do Badge usa a cor do texto do sistema (a mesma do texto escrito nesse modo). (product-owner, Rika)
- RN-04: Fora do modo de alto contraste, o Badge e o campo de texto continuam exatamente como hoje. (product-owner, Rika: só esse modo está no escopo)
- RN-05: O Badge continua sempre com texto escrito e o ponto continua escondido do leitor de tela, como hoje. No alto contraste o ponto é igual nas três variações, sem forma diferente: o texto é o que diferencia sucesso, aviso e erro. Ponto com forma diferente por variação seria design novo, em outra issue. (product-owner, Rika)
- RN-06: A wiki descreve o comportamento no modo de alto contraste nas páginas do Badge, do campo de texto e de Acessibilidade, incluindo a frase de que no alto contraste os pontos são iguais e o texto diferencia. (issue #25; product-owner, Rika)
- RN-07: No alto contraste, a borda de erro do campo é mais grossa que a normal (2px, a mesma espessura do contorno de foco) e usa a cor de destaque do sistema (a cor de seleção de texto que a pessoa escolheu no tema de contraste). (product-owner, Rika)
- RN-08: Quando a borda de erro engrossa no alto contraste, o espaço interno do campo diminui na mesma medida, para o texto e o cursor não pularem quando o erro aparece ou some. (product-owner, Rika)
- RN-09: Se a cor de destaque do sistema não aparecer em algum esquema de alto contraste, o caso volta para a PO antes de trocar de cor. (product-owner, Rika)

## Critérios de aceite

Badge:

- CA-01: QUANDO o modo de alto contraste do sistema está ligado e a página mostra um Badge de sucesso ENTÃO o sistema DEVE mostrar o ponto visível, na cor do texto do sistema. (RN-01, RN-03)
- CA-02: QUANDO o modo de alto contraste está ligado e a página mostra um Badge de aviso ENTÃO o sistema DEVE mostrar o ponto visível, na cor do texto do sistema. (RN-01, RN-03)
- CA-03: QUANDO o modo de alto contraste está ligado e a página mostra um Badge de erro ENTÃO o sistema DEVE mostrar o ponto visível, na cor do texto do sistema. (RN-01, RN-03)
- CA-04: QUANDO o modo de alto contraste está ligado ENTÃO o ponto DEVE ser igual nas três variações (mesma cor, tamanho e forma), o Badge DEVE continuar com o texto escrito e o ponto DEVE continuar escondido do leitor de tela. (RN-03, RN-05)

Campo de texto:

- CA-05: QUANDO o modo de alto contraste está ligado e o campo de uma linha está com erro ENTÃO o sistema DEVE mostrar a borda de erro com 2px e na cor de destaque do sistema, diferente da borda de 1px de um campo sem erro. (RN-02, RN-07)
- CA-06: QUANDO o modo de alto contraste está ligado e a área de texto de várias linhas está com erro ENTÃO o sistema DEVE mostrar a mesma borda de erro do CA-05. (RN-02, RN-07)
- CA-13: QUANDO o modo de alto contraste está ligado e o erro aparece ou some ENTÃO o texto e o cursor do campo DEVEM ficar no mesmo lugar e o tamanho do campo DEVE continuar o mesmo, porque o espaço interno diminui na mesma medida em que a borda engrossa. Um teste das regras de estilo confere essa compensação. (RN-08)
- CA-14: QUANDO, na verificação manual, a cor de destaque do sistema não aparece em algum esquema de alto contraste ENTÃO o dev DEVE parar e levar o caso à PO, sem trocar a cor por conta própria. (RN-09)
- CA-07: QUANDO o modo de alto contraste está ligado e o campo está sem erro ENTÃO o sistema DEVE mostrar a borda normal do campo, como o navegador já faz hoje nesse modo. (RN-02, RN-04)
- CA-08: QUANDO o modo de alto contraste está ligado e o erro do campo deixa de existir ENTÃO a borda de erro DEVE sumir e voltar a borda normal. (RN-02)

Fora do alto contraste:

- CA-09: QUANDO o modo de alto contraste está desligado ENTÃO o Badge DEVE aparecer igual a antes (ponto na cor do texto de cada variação), tanto em tela de computador quanto em celular. (RN-04)
- CA-10: QUANDO o modo de alto contraste está desligado ENTÃO o campo com erro DEVE aparecer igual a antes (borda na cor de erro do kit, mesma espessura), tanto em tela de computador quanto em celular. (RN-04)

Teste e wiki:

- CA-11: QUANDO a suíte de testes roda ENTÃO um teste DEVE conferir que as regras do modo de alto contraste existem para o ponto do Badge e para a borda de erro do campo, incluindo a compensação do espaço interno, e outro DEVE conferir que fora desse modo as regras de hoje continuam iguais. (RN-01, RN-02, RN-04)
- CA-12: QUANDO alguém lê as páginas do Badge, do campo de texto e de Acessibilidade na wiki ENTÃO DEVE encontrar como o ponto e a borda de erro aparecem no modo de alto contraste. (RN-06)

## Critérios de sucesso

- Com o alto contraste ligado (emulado no navegador), o ponto do Badge aparece igual nas três variações e o campo com erro tem a borda de 2px na cor de destaque do sistema, nas duas formas do campo, sem o conteúdo pular.
- Com o alto contraste desligado, nada muda na aparência, em computador e em celular.
- O teste das regras desse modo foi escrito antes da mudança e visto falhando pelo motivo certo.
- A wiki descreve o comportamento.
- Typecheck, suíte completa e build passam ao fim da fase, e nenhum teste existente foi alterado.

## Fora do escopo

- Outros estados em alto contraste (por exemplo, contorno de foco, campo desabilitado, obrigatório, passar o mouse): decisão da PO, só o ponto e a borda de erro entram.
- Outros componentes em alto contraste (Button, IconButton, Chip, Skeleton, Spinner, Icon): decisão da PO.
- Mudar a aparência fora do modo de alto contraste.
- Diferenciar sucesso, aviso e erro do Badge por forma do ponto no alto contraste: decisão da PO, seria design novo em outra issue.

## Plano de execução

T1 e T2 mexem no mesmo arquivo de estilos e no mesmo arquivo de teste, e o stage do git é compartilhado: por isso não rodam ao mesmo tempo, e T2 só começa depois do commit de T1. T3 é em outro repositório (o clone da wiki) e descreve o que foi entregue, por isso começa depois do commit de T2. Nenhuma tarefa toca em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`). Com um único dev (Davi), não há ganho em paralelizar.

As decisões da PO sobre a cor do ponto, as variações do Badge e a borda de erro estão em "Dúvidas", como respondidas. T1 pode começar assim que a especificação for aprovada.

Cada tarefa de código vira um único commit com teste e mudança juntos (`Feat :sparkles: [#25] ...`): o teste é escrito primeiro e visto falhando antes da mudança. Nunca escrever comentários no código (regra do usuário), nem no CSS nem nos testes.

- Fase 1 (sequencial): T1 → T2 → T3
- Fase 2: T4 (gate de fase)
- Gate de fase: `npm run typecheck`, `npm test` (suíte completa: testes Node e Vitest) e `npm run build`, rodados uma vez ao fim da fase e antes do reviewer.

O projeto não tem linter nem formatador configurados e não tem CI em `.github/workflows`. A checagem de tipos é rápida e fica no gate de cada tarefa de código.

## Tarefas

### T1 Ponto do Badge visível no alto contraste

- **O quê:** adicionar ao `components.css` um bloco `@media (forced-colors: active)` em que `.uk-badge__dot` é pintado com `CanvasText`, igual nas três variações, com teste das regras desse modo.
- **Onde:** `src/styles/components.css` (perto da regra `.uk-badge__dot`) e um arquivo de teste novo `src/styles/test/forcedColors.test.ts`.
- **Dev:** Davi
- **Depende de:** nada (decisões 1 e 2 da PO já registradas)
- **Reaproveita:** `extractMediaBlocks`, `removeMediaBlocks` e `findRules` de `src/styles/test/`, e `iconButtonMotion.test.ts` como modelo de teste de regra dentro de `@media`.
- **Atende:** RN-01, RN-03, RN-04, RN-05; CA-01 a CA-04, CA-09, CA-11 (parte do Badge)
- **Pronto quando:**
  - O cabeçalho do bloco é escrito exatamente `@media (forced-colors: active)`: `extractMediaBlocks` procura o texto literal `@media ${query}`, e outro espaçamento faz o teste ler um bloco vazio.
  - Dentro do bloco, a regra `.uk-badge__dot` usa a palavra-chave `CanvasText` (decisão 1 da PO). Uma regra só, sem regras por variação (`.uk-badge--warning`, `.uk-badge--danger`) no bloco, cobre as três variações e garante o ponto igual (decisão 2 da PO).
  - Antes de escolher a forma de pintar, Davi confere na emulação de alto contraste do navegador (DevTools, "Emulate CSS media feature forced-colors") se a cor do sistema em `background-color` sobrevive ao modo ou se o ponto precisa de `forced-color-adjust: none`. Se nenhum dos dois funcionar, pintar o ponto com uma borda da largura do ponto é a alternativa. Registra no relato o que usou e por quê.
  - Testes em `forcedColors.test.ts`: dentro do bloco de alto contraste existe a regra do ponto com `CanvasText`; dentro do bloco não há regra de ponto por variação; fora dos blocos `@media` (`removeMediaBlocks`), o ponto continua com `background-color: currentColor`.
  - O teste existente `componentTokens.test.ts` (o `declarationsOf` pega a primeira regra com o seletor no CSS inteiro) e o `findUnprefixedClasses.test.ts` continuam passando sem alteração.
  - O componente `Badge.tsx` não muda: o ponto continua `aria-hidden`.
  - Verificação manual na emulação: ponto visível em sucesso, aviso e erro com alto contraste; sem alto contraste, igual a antes.
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test, análise do texto do CSS). Deve falhar primeiro: "o ponto do Badge usa a cor do texto do sistema no modo de alto contraste" (hoje não existe o bloco).
- **Gate:** `npm run typecheck` e `node --test src/styles/test/forcedColors.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** pendente

### T2 Borda de erro do campo visível no alto contraste

- **O quê:** no bloco `@media (forced-colors: active)`, fazer `.uk-text-field__control--invalid` mostrar a borda de erro com `var(--border-width-active)` e cor `Highlight`, compensando o espaço interno, com teste.
- **Onde:** `src/styles/components.css` (o bloco criado em T1, ou um segundo bloco com o mesmo cabeçalho perto da regra `.uk-text-field__control--invalid`) e `src/styles/test/forcedColors.test.ts`.
- **Dev:** Davi
- **Depende de:** T1 (mesmos arquivos; começa só depois do commit de T1)
- **Reaproveita:** o arquivo de teste de T1, os tokens `--border-width` (1px), `--border-width-active` (2px), `--space-3` e `--space-4`, e o `padding: var(--space-3) var(--space-4)` da regra base `.uk-text-field__control`.
- **Atende:** RN-02, RN-04, RN-07, RN-08, RN-09; CA-05 a CA-08, CA-10, CA-11, CA-13, CA-14
- **Pronto quando:**
  - Dentro do bloco de alto contraste, a regra `.uk-text-field__control--invalid` usa `border-width: var(--border-width-active)` e `border-color: Highlight` (decisão 3 da PO; `Highlight` fixado por esta especificação, ver decisão 3). A mesma classe vale para o campo de uma linha e para a área de texto, então uma regra cobre os dois (CA-06).
  - Na mesma regra, o espaço interno diminui exatamente a diferença entre as duas espessuras, nos dois eixos, usando os tokens e não números soltos: `calc(var(--space-3) - (var(--border-width-active) - var(--border-width)))` na vertical e o mesmo com `var(--space-4)` na horizontal. Assim o tamanho total do campo e a posição do texto não mudam quando o erro aparece ou some (CA-13).
  - Davi confere na emulação que `Highlight` na borda sobrevive ao modo; se não, usa `forced-color-adjust: none` só nessa regra, e registra o que usou. Se `Highlight` não aparecer (ou ficar igual ao fundo) em algum esquema de contraste testado, Davi para e leva o caso à PO, sem trocar a cor (CA-14).
  - Testes em `forcedColors.test.ts`: dentro do bloco existe a regra da borda de erro com `var(--border-width-active)` e `Highlight`; a mesma regra traz o espaço interno compensado com `--space-3`, `--space-4`, `--border-width-active` e `--border-width` (teste da compensação); fora dos blocos `@media`, a borda de erro continua só `border-color: var(--danger-ink)` e a base do campo continua `var(--border-width) solid var(--border-control)` com `padding: var(--space-3) var(--space-4)`.
  - Os testes de T1, o `componentTokens.test.ts` e o `findUnprefixedClasses.test.ts` continuam passando sem alteração.
  - Verificação manual na emulação: campo de uma linha e área de texto com erro mostram a borda de 2px em `Highlight`; ao ligar e desligar o erro, o texto não pula e o campo não muda de tamanho; sem erro, borda normal; sem alto contraste, igual a antes.
  - Sem comentários no código.
  - Gate verde.
- **Teste:** unitário (node:test, análise do texto do CSS). Devem falhar primeiro: "o campo com erro mostra borda de 2px na cor de destaque do sistema no modo de alto contraste" e "o campo com erro no alto contraste compensa o espaço interno pela borda mais grossa".
- **Gate:** `npm run typecheck` e `node --test src/styles/test/forcedColors.test.ts`. Lint e formatação não se aplicam.
- **Modelo:** padrao
- **Status:** pendente

### T3 Wiki descreve o alto contraste

- **O quê:** descrever na wiki como o ponto do Badge e a borda de erro do campo aparecem no modo de alto contraste.
- **Onde:** `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-Badge.md`, `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-TextField.md` e `/home/felipe/pessoal/ui-kit.wiki-clone/Acessibilidade.md` (só esses arquivos, e só no clone).
- **Dev:** Davi
- **Depende de:** T2 (a wiki descreve o que foi entregue)
- **Reaproveita:** a seção do ponto na página do Badge, a linha "Erro: borda e mensagem em `danger-ink`" na página do campo e a tabela "Regras por componente" e a seção "O que o código não prova" na página de Acessibilidade.
- **Atende:** RN-05, RN-06; CA-12
- **Pronto quando:**
  - Página do Badge: diz que, no alto contraste, o ponto usa a cor do texto do sistema e continua visível nas três variações, com a linha "No alto contraste os pontos são iguais; o texto diferencia." (decisão 2 da PO).
  - Página do campo: diz que, no alto contraste, a borda de erro tem 2px na cor de destaque do sistema e que o espaço interno é compensado para o conteúdo não pular.
  - Página de Acessibilidade: nova seção "Alto contraste" dizendo que o kit respeita o modo de alto contraste do sistema no ponto do Badge e na borda de erro do campo, e que os outros componentes e estados ainda não foram tratados; e que a verificação visual desse modo é manual.
  - Antes de editar, `git pull --rebase` no clone (outros agentes editam o clone). Commit local só dos três arquivos, com caminhos explícitos: `git commit -m "Docs :bulb: [#25] ..." -- Componente-Badge.md Componente-TextField.md Acessibilidade.md`, sem push.
  - `git show --stat HEAD` no clone mostra só esses três arquivos.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das três páginas conferindo os pontos acima e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** pendente

### T4 Gate de fase

- **O quê:** rodar as checagens completas do projeto depois de T1, T2 e T3, antes do reviewer.
- **Onde:** worktree da tarefa.
- **Dev:** Davi
- **Depende de:** T1, T2 e T3
- **Reaproveita:** os comandos do `package.json`.
- **Atende:** critérios de sucesso
- **Pronto quando:** `npm run typecheck`, `npm test` (Node e Vitest) e `npm run build` passam, com a contagem de testes registrada.
- **Teste:** nenhum novo.
- **Gate:** `npm run typecheck`, `npm test` e `npm run build`.
- **Modelo:** economico
- **Status:** pendente

## Dúvidas

Product-owner (Rika):

- Nenhuma em aberto.

Decisões registradas (respostas da PO, Rika, repassadas pelo dev Davi):

1. **Cor do ponto do Badge:** `CanvasText`, a cor do texto do sistema nesse modo (RN-03).
2. **Variações do Badge:** o ponto é igual nas três variações, sem forma diferente; o texto diferencia. Forma diferente seria design novo, em outra issue. A wiki ganha a linha "No alto contraste os pontos são iguais; o texto diferencia." (RN-05, RN-06)
3. **Borda de erro:** opção (c), borda de 2px (a espessura do contorno de foco) na cor de destaque do sistema, com o espaço interno compensado para o conteúdo não pular, e a compensação entra no aceite com teste (RN-07, RN-08, CA-13). A PO aceitou `Mark` ou `Highlight`; esta especificação fixa **`Highlight`**: é a cor de seleção de texto, que os temas de contraste do Windows deixam a pessoa escolher e que os navegadores reconhecem há muito tempo, enquanto `Mark` é mais recente, não tem correspondente nos temas de contraste do Windows e pode sair numa cor fixa que não segue o tema. Se `Highlight` sumir em algum esquema, o caso volta para a PO (RN-09, CA-14).

Usuário:

- Nenhuma. O alto contraste do sistema existe essencialmente no Windows; no celular a regra não muda nada, e o CA-09 e o CA-10 garantem que fora desse modo, inclusive no celular, a aparência não muda.
