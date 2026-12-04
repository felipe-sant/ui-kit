# Catálogo rola para os lados em tela de 360 px

> Status: em-andamento
> Tipo: bug
> Tamanho: pequena
> Branch: fix/29-rolagem-lateral-no-catalogo
> Criada em: 2026-12-04

O tamanho é pequeno, mas as seções de bug, o plano com gate de fase e as dúvidas foram mantidos, no modelo da especificação da #22.

## Objetivo

O catálogo visual do kit deixa de rolar para os lados em uma tela de 360 px. A frase de exemplo da seção de tipografia passa a quebrar a palavra longa quando ela não cabe na linha, sem mudar o tamanho da letra nem o visual em telas maiores.

## Comportamento observado

Em uma tela de 360 px de largura, a página do catálogo chega a cerca de 393 px e ganha rolagem para os lados. Fonte: issue #29. O problema já existia antes das correções das issues #22 e #24 (achado do QA na especificação da #22).

## Comportamento esperado

A 360 px, a página do catálogo cabe na largura da tela e não há rolagem para os lados. Nas telas maiores, o catálogo fica igual ao de hoje.

## Impacto

Em celulares pequenos, quem consulta o catálogo precisa rolar para os lados, e parte do conteúdo fica fora da tela. Isso atrapalha a conferência visual do kit em telas estreitas.

## Como reproduzir

1. Gere o catálogo visual do kit.
2. Abra o catálogo em um navegador com a tela em 360 px de largura.
3. Role até a seção de tipografia: a frase de exemplo nos tamanhos de título passa da largura da tela, e a página rola para os lados.

## Evidência

Medição feita pela orchestrator no Chrome sem interface, com o catálogo em uma moldura de 360 px:

- A frase de exemplo da seção de tipografia ("Desenvolvedor full stack em TypeScript"), no tamanho do título principal, precisa de 371 px, mas só há 297 px disponíveis.
- Nenhum outro elemento do catálogo passou da largura na mesma medição.

## Causa suspeita

Hipótese, apoiada pela medição acima: a palavra mais longa da frase de exemplo, nos tamanhos grandes de título, é mais larga que o espaço disponível, e a regra de estilo dessa frase não permite quebrar uma palavra no meio. Hoje essa regra só define a margem e a cor.

## Regras

- **RN-01** A 360 px de largura, o catálogo visual não tem rolagem para os lados. Fonte: usuário (aceite da issue #29).
- **RN-02** O visual do catálogo em telas grandes não muda, e o tamanho da letra das amostras de tipografia também não. Fonte: usuário (fora do escopo) e orchestrator.
- **RN-03** A correção vem com um teste que reproduz o problema antes de ser corrigido. Fonte: usuário (aceite da issue #29).

## Critérios de aceite

- **CA-01** QUANDO o catálogo é aberto em uma tela de 360 px de largura ENTÃO o sistema DEVE mostrar a página sem rolagem para os lados, com a largura da página igual à da tela. Cobre RN-01. Verificação: QA em navegador de verdade, nos dois temas (o ambiente de teste automático não calcula tamanhos).
- **CA-02** QUANDO a frase de exemplo da seção de tipografia aparece em um tamanho de título cuja palavra mais longa não cabe na linha ENTÃO o sistema DEVE quebrar essa palavra em mais de uma linha, dentro do espaço disponível, sem diminuir o tamanho da letra. Cobre RN-01 e RN-02. Verificação: QA em navegador a 360 px.
- **CA-03** QUANDO as regras de estilo da frase de exemplo de tipografia são conferidas ENTÃO o sistema DEVE permitir quebrar palavra longa nessa frase, e a margem e a cor DEVEM continuar as de hoje. Cobre RN-01, RN-02 e RN-03. Verificação: teste automático, escrito antes da correção e visto falhando.
- **CA-04** QUANDO o catálogo é aberto em tamanho de computador ENTÃO o sistema DEVE mostrá-lo como antes: as frases de exemplo em uma linha quando cabem, mesmo tamanho de letra, mesmas cores e mesmo espaçamento. Cobre RN-02. Verificação: QA em navegador, comparando com a versão atual.
- **CA-05** QUANDO a suíte inteira roda depois da correção ENTÃO todos os testes que passavam antes DEVEM continuar passando, e o build DEVE funcionar. Cobre RN-02.

## Fora do escopo

- Mudar o visual do catálogo em telas grandes (usuário).
- Mudar o tamanho da letra, a frase de exemplo ou os tamanhos de título do kit: a correção só permite a quebra da palavra.
- Outros elementos do catálogo: não passaram da largura na medição. Se o QA encontrar outro elemento estourando depois da correção, vira achado novo.
- Componentes do kit: o problema é só do catálogo visual.

## Plano de execução

- Typecheck: medido em 0,21 s na especificação da #22, não é lento. Fica no gate da tarefa.
- CI, lint e formatador: o repositório não tem CI, linter nem formatador. Lint e formatação não se aplicam.
- Comandos: `npm run typecheck`, `npm test` (roda `test:node` e `test:components`) e `npm run build`.
- **Arquivo compartilhado:** outras pessoas trabalham ao mesmo tempo nas issues #28, #26 e #21, e o `src/catalog/catalog.css` pode ser tocado por elas. Um commit com caminho leva o arquivo inteiro. Antes de editar e antes de commitar, rode `git diff HEAD -- src/catalog/catalog.css` e confira que só há a sua mudança; se houver mudança de outra pessoa, espere ela commitar. Commite sempre pelo caminho exato dos seus arquivos.

Fases:

- **Fase 1 (sequencial):** T1.
  - Gate de fase: `npm run build`, `npm test` (suíte inteira) e `npm run typecheck`. Lint e formatação não se aplicam. Depois, revisão e QA em navegador (CA-01 e CA-02 a 360 px; CA-04 em tamanho de computador; nos dois temas).

## Tarefas

### T1 Quebrar palavra longa na frase de exemplo de tipografia do catálogo

- **O quê:** permitir que a frase de exemplo da seção de tipografia quebre palavra longa, para o catálogo não rolar para os lados a 360 px.
- **Onde:** `src/catalog/catalog.css` (regra `.catalog-specimen-sample`, hoje só `margin: 0` e `color: var(--text-strong)`); teste novo em `src/catalog/test/` (por exemplo, `catalogSpecimenSample.test.ts`, `node:test`; o Vitest só pega arquivos `.test.tsx`). `src/catalog/buildCatalogHtml.ts` só se a correção exigir.
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** `findRules` de `src/styles/test/`, no modelo de `src/catalog/test/catalogThemeButton.test.ts` (lê o `catalog.css`) e de `src/styles/test/longWord.test.ts` (confere `overflow-wrap`). O `catalog.css` já usa `overflow-wrap: anywhere` em `.catalog-icon-name`. A frase de exemplo é um parágrafo comum, fora de caixa flexível, então `overflow-wrap: anywhere` ou `break-word` resolvem; seguir o valor já usado no catálogo, ou provar em navegador o escolhido.
- **Atende:** RN-01, RN-02, RN-03; CA-01 a CA-05.
- **Pronto quando:**
  - O teste confere que a regra `.catalog-specimen-sample` permite quebrar palavra longa e que a margem e a cor continuam as de hoje.
  - Tamanho de letra, altura de linha, peso e a frase de exemplo não mudam (RN-02).
  - O teste do comando do catálogo (`scripts/test/buildCatalog.test.ts`) e os de `src/catalog/test/` continuam passando.
  - Commit pelo caminho exato: `Fix :bug: [#29] Quebra palavra longa na amostra de tipografia do catálogo`.
- **Teste:** unitário (`node:test`), escrito antes da correção. Deve falhar primeiro: "a frase de exemplo de tipografia permite quebrar palavra longa", com falha de asserção porque a regra não tem `overflow-wrap`. O ambiente de teste não calcula tamanhos, então a prova a 360 px fica com o QA em navegador (CA-01 e CA-02). Registrar no status o nome do teste e a mensagem da falha.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm test`. Lint e formatação não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 17737e4, só com o estilo do catálogo e o teste da frase de exemplo; revisão do Fábio e QA da Gabi nos dois temas pendentes).
  - Vermelho visto antes: "a frase de exemplo permite quebrar palavra longa" falhou porque não havia quebra de palavra. O segundo teste, de margem e cor, passou antes e depois.
  - Correção: a frase de exemplo ganhou `overflow-wrap: anywhere` (`.catalog-specimen-sample`).
  - Medida no Chrome sem interface, a 360 px, tema claro: antes 395 px de conteúdo; depois 345 px para 345 px disponíveis, sem rolagem lateral.
  - Gate: typecheck ok, 315 node:test e 224 Vitest passando, build ok.

## Dúvidas

### Para o product-owner

Nenhuma.

### Para o usuário

Nenhuma.
