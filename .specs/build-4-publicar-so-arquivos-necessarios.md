# Publicar só os arquivos necessários no pacote

> Status: implementada
> Tipo: funcionalidade
> Tamanho: media
> Branch: build/4-publicar-so-arquivos-necessarios
> Criada em: 2026-11-29

Issue: #4

## Objetivo

Fazer o pacote levar apenas o que quem instala usa (os estilos dos tokens, as fontes com suas licenças e a licença do projeto) e impedir que ele seja publicado por engano antes da primeira versão. Hoje o pacote levaria 77 arquivos, quase todos internos: configurações de agentes, regras de trabalho, modelos de issue, testes e arquivos de apoio. O pacote também passa a declarar a versão mínima do Node usada no desenvolvimento e ganha o nome definitivo.

## Regras

- RN-01: A lista do que entra no pacote é explícita e traz só o arquivo de estilos dos tokens gerado, a pasta de fontes (os arquivos de fonte e as licenças delas) e a licença do projeto. A pasta de saída gerada não entra inteira, só o arquivo de estilos dos tokens. (product-owner; fontes com licenças por decisão do usuário)
- RN-02: Ficam fora do pacote as configurações de agentes, os modelos de issue e automações do repositório, o código-fonte, os scripts, os testes, o catálogo visual (inclusive o gerado) e o arquivo de origem dos tokens. (product-owner)
- RN-03: A descrição do pacote e a licença continuam entrando, porque o npm as inclui sempre. (product-owner)
- RN-04: O pacote fica marcado como não publicável até a primeira versão estar pronta. (product-owner)
- RN-05: O pacote declara como versão mínima do Node a mesma da wiki: Node 22 a partir da 22.22.2, ou Node 24.15.0 em diante. Ela é o mínimo do desenvolvimento. (product-owner)
- RN-06: O nome do pacote passa a ser `@felipe-sant/ui-kit`. A versão não muda. (usuário)
- RN-07: Um teste automático confere a lista exata do que seria publicado e falha se entrar ou sair qualquer arquivo. O teste gera antes o arquivo de estilos dos tokens, para não depender de uma geração anterior. (product-owner)
- RN-08: Só mudam o nome, a marcação de não publicável, a lista de arquivos, a versão mínima do Node e a licença declarada. Dependências, comandos, pontos de entrada e configuração do TypeScript ficam como estão. No arquivo de travamento de versões só podem mudar o nome, a licença (de ISC para MIT) e, se o npm gravar, a versão mínima do Node; qualquer outra mudança nele faz o dev parar e relatar. (product-owner; licença e versão mínima do Node no travamento: usuário)
- RN-09: A licença declarada no pacote passa a ser MIT, igual ao arquivo de licença do projeto. (usuário)

## Critérios de aceite

- CA-01: QUANDO o teste do conteúdo do pacote roda ENTÃO o sistema DEVE gerar o arquivo de estilos dos tokens e confirmar que o pacote traz exatamente: a descrição do pacote, a licença, o arquivo de estilos dos tokens e todos os arquivos da pasta de fontes (fontes e licenças), nem mais nem menos. (RN-01, RN-03, RN-07)
- CA-02: QUANDO um arquivo a mais entra no pacote (por exemplo, um arquivo novo fora da lista) ENTÃO o teste DEVE falhar e mostrar qual arquivo sobrou. (RN-07)
- CA-03: QUANDO um arquivo esperado não entra no pacote (por exemplo, o arquivo de estilos dos tokens ou uma licença de fonte) ENTÃO o teste DEVE falhar e mostrar qual arquivo faltou. (RN-07)
- CA-04: QUANDO uma fonte nova é colocada na pasta de fontes ENTÃO o teste DEVE continuar passando sem precisar listar o nome dela à mão. (RN-01, RN-07)
- CA-05: QUANDO se confere o que seria publicado ENTÃO nada das configurações de agentes, dos modelos de issue e automações, do código-fonte, dos scripts, dos testes, do arquivo de origem dos tokens nem do catálogo gerado DEVE aparecer. (RN-02)
- CA-06: QUANDO o catálogo visual foi gerado na máquina antes de conferir o pacote ENTÃO o catálogo gerado NÃO DEVE entrar no pacote e o teste DEVE continuar passando. (RN-01, RN-02)
- CA-07: QUANDO alguém tenta publicar o pacote de verdade ENTÃO o npm DEVE recusar avisando que o pacote é privado. A simulação de publicação do npm não serve como prova, porque não confere essa marcação; a prova automática é o teste confirmar que o pacote está marcado como não publicável. (RN-04)
- CA-08: QUANDO se confere a versão mínima do Node declarada ENTÃO ela DEVE ser exatamente a da wiki (22.22.2 em diante na linha 22, ou 24.15.0 em diante). (RN-05)
- CA-09: QUANDO se confere o nome e a versão do pacote ENTÃO o nome DEVE ser `@felipe-sant/ui-kit` e a versão DEVE continuar a de hoje. (RN-06)
- CA-10: QUANDO se compara a mudança com a versão anterior ENTÃO só o nome, a marcação de não publicável, a lista de arquivos, a versão mínima do Node e a licença declarada DEVEM ter mudado, e no arquivo de travamento de versões só o nome, a licença e, se o npm gravar, a versão mínima do Node. (RN-08, RN-09)
- CA-11: QUANDO a suíte completa e a checagem de tipos rodam ENTÃO as duas DEVEM passar. (RN-07, RN-08, RN-09)
- CA-12: QUANDO se confere a licença declarada no pacote ENTÃO ela DEVE ser MIT, e o teste DEVE falhar se for outra. (RN-09)

## Critérios de sucesso

- Simular o empacotamento mostra apenas os arquivos esperados (hoje são 13: descrição do pacote, licença, estilos dos tokens, sete fontes e três licenças de fonte), em vez de 77.
- Uma tentativa real de publicação é recusada.
- Qualquer mudança futura no conteúdo do pacote faz o teste falhar até alguém atualizar a lista de propósito. Isso inclui um README criado no futuro, que o npm inclui sozinho: o teste falhar nesse caso é o comportamento esperado.

## Fora do escopo

- Compilação dos componentes, ferramenta de build, React e dependências de pares: dependem de decisões ainda abertas (issue).
- Mudança de versão do pacote (product-owner).
- Mudanças em dependências, comandos, pontos de entrada e configuração do TypeScript (product-owner).
- Atualização da wiki (Roadmap e Desenvolvimento): feita depois pelo dev, fora desta especificação.

## Plano de execução

Um único dev (dev-devops), tudo em sequência, sem `[P]`. Cada tarefa é um commit atômico no padrão `Build :rocket: [#4] ...`, com o teste escrito primeiro e visto falhando dentro da própria tarefa, para que nenhum commit fique com a suíte quebrada.

- Fase 1 (sequencial): T1 → T2
- Gate de fase: `npm run build:tokens` e `npm test` (suíte completa), mais `npm run typecheck`. Não há linter nem formatador no projeto.

Antes de começar: a worktree não tem as dependências instaladas (a checagem de tipos responde que o `tsc` não existe). Rode `npm ci` na worktree. A checagem de tipos é rápida, então fica no gate de cada tarefa.

## Tarefas

### T1 - Teste do conteúdo do pacote e lista explícita de arquivos

- O quê: criar o teste que confere a lista exata do que seria publicado e declarar a lista `files` no `package.json` para que ele passe.
- Onde: `scripts/test/packageContents.test.ts` (novo) e o campo `files` de `package.json`.
- Dev: dev-devops
- Depende de: nada
- Reaproveita: o estilo de `scripts/test/buildTokens.test.ts` (`node:test`, `node:assert/strict`, `execFileSync`, caminhos a partir de `import.meta.dirname`); `scripts/buildTokens.ts`, que sem argumento grava em `dist/tokens.css`.
- Atende: RN-01, RN-02, RN-03, RN-07; CA-01 a CA-06, CA-11
- Pronto quando:
  - O teste roda `node scripts/buildTokens.ts` sem argumento a partir da raiz do repositório e depois `npm pack --dry-run --json` também na raiz, lê só a saída padrão e compara a lista de caminhos ordenada com a esperada.
  - A lista esperada é `package.json`, `LICENSE`, `dist/tokens.css` e todos os arquivos de `fonts/` lidos do diretório de forma recursiva (inclusive `fonts/licenses/`), sem nomes de fonte escritos à mão.
  - A falha mostra o que sobrou e o que faltou (por exemplo, comparando as listas com `deepStrictEqual`).
  - `files` no `package.json` é exatamente `["dist/tokens.css", "fonts/"]` (LICENSE e package.json entram sozinhos; confirmar no dry-run).
  - Rodar `npm run catalog` e depois o teste de novo continua passando (o catálogo gerado não entra).
  - Gate verde.
- Teste: integração. Deve falhar primeiro com a lista atual de 77 arquivos (sobram `.claude/`, `.github/`, `src/`, `scripts/`, `tokens/tokens.json` e outros), e passar depois de declarar `files`.
- Gate: `npm run typecheck` e `npm test`.
- Modelo: padrao
- Status: feita (commit 26593c6; teste falhou antes com .claude/agents, .github e src sobrando; typecheck ok; 60 testes passando, também com o catálogo gerado antes; pacote com 13 arquivos)

### T2 - Nome, marcação de não publicável, versão mínima do Node e licença

- O quê: trocar o nome para `@felipe-sant/ui-kit`, marcar o pacote como privado, declarar a versão mínima do Node e trocar a licença para MIT, com teste que confere os quatro campos.
- Onde: campos `name`, `private`, `engines` e `license` de `package.json`; campos do pacote raiz em `package-lock.json` que o npm atualizar (ver Pronto quando); o mesmo arquivo de teste da T1.
- Dev: dev-devops
- Depende de: T1
- Reaproveita: o arquivo de teste da T1.
- Atende: RN-04, RN-05, RN-06, RN-08, RN-09; CA-07 a CA-12
- Pronto quando:
  - O teste confere, lendo o `package.json`, que `private` é `true`, `engines.node` é exatamente `^22.22.2 || >=24.15.0`, `name` é `@felipe-sant/ui-kit`, `license` é `MIT` e `version` continua `1.0.0`.
  - Depois de `npm install --package-lock-only`, a diferença no `package-lock.json` é só o `name`, a `license` (ISC para MIT) e, se o npm gravar, o `engines` do pacote raiz. Qualquer outra mudança no lock: pare e relate antes de commitar.
  - A diferença no `package.json` é só nesses quatro campos.
  - Verificação manual, nunca na suíte: `npm publish` termina com erro dizendo que o pacote é privado. Não use `npm publish --dry-run` como prova, porque ele passa mesmo com o pacote privado.
  - Gate verde.
- Teste: integração. Deve falhar primeiro nas checagens de `private`, `engines`, `name` e `license`, e passar depois de mudar os campos.
- Gate: `npm run typecheck` e `npm test`.
- Modelo: economico
- Status: feita (commit 102e262; teste falhou antes em private; typecheck ok; 61/61 testes; npm publish recusado com EPRIVATE; package-lock mudou só name, license e engines)

### Correção pós-revisão

- Commit c79c721: corrige as sugestões 1 a 3 do reviewer, por decisão do usuário (o teste ignora os arquivos que o npm descarta e as checagens do pacote ficam separadas). 65/65 testes e typecheck ok. Reviewer aprovou sem achado bloqueante.
- Sugestão 4 (atualizar a wiki) fica para depois do merge, fora desta especificação.

## Dúvidas

Product-owner:
- Nenhuma em aberto. Resolvidas pelo usuário: licença corrigida para MIT nesta entrega (RN-09); no travamento de versões podem mudar o nome, a licença e a versão mínima do Node (RN-08).

Usuário:
- Nenhuma.
