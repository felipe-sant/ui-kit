# Conferir os ícones do kit contra os do portfólio e fechar a lista

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/14-conferir-icones-do-kit
> Criada em: 2026-12-04

## Objetivo

O kit recebeu 23 ícones na issue #9, copiados do portfólio. Esta tarefa confirma que cada ícone do portfólio tem o mesmo desenho e a mesma espessura de traço no kit, trava essa equivalência com testes que não dependem do portfólio para rodar e publica a lista final de ícones na wiki e no catálogo visual.

A conferência prévia (feita pela orchestrator e repetida na leitura desta especificação) indica que nenhum ícone falta nem difere. O trabalho real é: travar a equivalência com teste, permitir o ícone em 24 pixels, mostrar os ícones no catálogo nesse tamanho e corrigir a wiki, que ainda tem páginas desatualizadas.

Quem ganha: quem mantém o kit, que passa a ter a garantia de que um ícone não muda de desenho sem querer, e quem consulta o catálogo e a wiki, que passa a ver a lista real.

## Regras

- **RN-01** O kit traz os 23 ícones de interface do portfólio, com o mesmo desenho e o mesmo traço. Fonte: issue #14 (critério 1) e RN-12 da #9.
- **RN-02** GitHub e LinkedIn são marcas, não ícones de interface: ficam no portfólio e não entram no kit. Fonte: issue #14 (critério 4) e RN-12 da #9 (decisão b do usuário).
- **RN-03** Todo ícone tem área de desenho de 24 por 24, traço de 2 na cor do texto, pontas e cantos arredondados e é decorativo (escondido do leitor de tela). Só a estrela é preenchida. Fonte: portfólio e RN-13 da #9.
- **RN-04** Um ícone que falte ou difira do portfólio é incluído ou corrigido no kit, sempre com teste. Fonte: issue #14 (critério 2).
- **RN-05** A lista final de ícones fica publicada na wiki e no catálogo visual. Fonte: issue #14 (critério 3).
- **RN-06** A edição da wiki está autorizada só no clone local da wiki, com commit local. O envio ao GitHub só acontece depois que a orchestrator avisar que o reviewer aprovou. Fonte: usuário (via dev-front).
- **RN-07** O catálogo mostra os ícones em grade, cada um com o seu nome, em 24 pixels, usando o próprio componente de ícone nesse tamanho. Fonte: usuário (resposta U-01 e decisão final).
- **RN-08** As páginas Home, Desenvolvimento, Roadmap-do-pacote-npm e Pontos-a-revisar da wiki deixam de dizer que a #9 está "em revisão", porque ela já foi mesclada. Fonte: usuário (respostas U-03 e U-04).
- **RN-09** O tamanho do ícone passa a ser qualquer valor inteiro de 12 a 24 pixels (muda a RN-14 da #9, que era de 12 a 20). O padrão continua 16. Fonte: usuário (decisão final e resposta U-05).
- **RN-10** O indicador giratório (Spinner) usa o mesmo tipo de tamanho do ícone, então também vai de 12 a 24 pixels. O padrão dele continua 14. Fonte: usuário (resposta U-06).
- **RN-11** A lista final de ícones publicada na wiki e no catálogo não contém GitHub nem LinkedIn. A nota de que eles ficam no portfólio aparece só na wiki, como texto à parte, fora da lista. Fonte: product-owner (resposta P-01).

## Critérios de aceite

Equivalência com o portfólio

- **CA-01** QUANDO a lista de ícones do kit é comparada com a do portfólio ENTÃO ela DEVE ser igual à do portfólio sem GitHub e LinkedIn, sem nome a mais nem a menos. Cobre RN-01, RN-02.
- **CA-02** QUANDO cada um dos 23 ícones é desenhado ENTÃO as peças do desenho (linhas, círculos, retângulos e polígonos), na mesma ordem e com as mesmas medidas, DEVEM ser iguais às da versão do portfólio de 25 de outubro de 2026, registradas no próprio teste. Cobre RN-01.
- **CA-03** QUANDO cada um dos 23 ícones é desenhado ENTÃO ele DEVE ter área de 24 por 24, traço de 2 na cor do texto e pontas e cantos arredondados, e só a estrela DEVE ser preenchida. Cobre RN-03.
- **CA-04** QUANDO alguém muda a espessura do traço, uma medida de um desenho, remove uma peça de um desenho, tira o preenchimento da estrela ou acrescenta ou remove um nome ENTÃO pelo menos um teste DEVE falhar. Cobre RN-01, RN-03, RN-04.
- **CA-05** QUANDO os testes dos ícones rodam ENTÃO eles NÃO DEVEM ler nada do portfólio: os valores esperados, tirados da versão do portfólio de 25 de outubro de 2026, ficam no próprio kit. Cobre RN-01.
- **CA-06** QUANDO a conferência final encontra um ícone que falta ou difere do portfólio ENTÃO ele DEVE ser incluído ou corrigido com um teste que falhou antes da correção. Cobre RN-04.
- **CA-07** QUANDO alguém pede o ícone de GitHub ou de LinkedIn ao kit ENTÃO a checagem de tipos DEVE recusar, como já acontece hoje. Cobre RN-02.

Tamanho de 12 a 24

- **CA-19** QUANDO um ícone é pedido com 12 ou 24 pixels (os limites) ENTÃO a checagem de tipos DEVE aceitar e o ícone DEVE medir exatamente esse tamanho. Cobre RN-09.
- **CA-20** QUANDO um ícone é pedido com 11 ou 25 pixels ENTÃO a checagem de tipos DEVE recusar. Cobre RN-09.
- **CA-21** QUANDO um ícone é pedido sem tamanho ENTÃO ele DEVE continuar medindo 16, como antes. Cobre RN-09.
- **CA-22** QUANDO o indicador giratório é pedido com 12 ou 24 pixels ENTÃO a checagem de tipos DEVE aceitar e ele DEVE medir esse tamanho; com 11 ou 25, DEVE recusar; sem tamanho, DEVE continuar medindo 14. Cobre RN-10.
- **CA-23** QUANDO um projeto consumidor importa o tipo de tamanho pela entrada pública ENTÃO ele DEVE aceitar 24 e recusar um tamanho inválido (por exemplo, 25 ou 99). Cobre RN-09.

Catálogo

- **CA-08** QUANDO o catálogo é gerado ENTÃO ele DEVE ter uma seção de ícones com os 23 ícones do kit em grade, cada um com o seu nome escrito junto, sem GitHub nem LinkedIn e sem nenhuma nota sobre eles. Cobre RN-02, RN-05, RN-07, RN-11.
- **CA-09** QUANDO a seção de ícones é mostrada ENTÃO cada ícone DEVE ser o componente de ícone do kit desenhado com 24 pixels (gerado a partir dele, não copiado à mão nem ampliado pelo estilo da página) e seguir a cor do texto nos temas claro e escuro. Cobre RN-03, RN-05, RN-07, RN-09.
- **CA-10** QUANDO o catálogo é gerado sem nenhum ícone (lista vazia) ENTÃO a seção de ícones NÃO DEVE aparecer, como já acontece com as outras seções vazias. Cobre RN-05.
- **CA-11** QUANDO a página do catálogo, com a seção de ícones, passa pela verificação automática de acessibilidade ENTÃO NÃO DEVE haver violações, e os desenhos DEVEM ficar escondidos do leitor de tela, que lê só os nomes. Cobre RN-03, RN-05.
- **CA-12** QUANDO o catálogo é aberto em uma tela de celular (375 pixels de largura) ENTÃO a grade de ícones DEVE quebrar em linhas, sem rolagem lateral. Cobre RN-05.
- **CA-13** QUANDO o catálogo é aberto em tela de computador ENTÃO as seções de cores, tipografia, espaço, raio e sombra DEVEM continuar como antes, e a seção de ícones DEVE seguir o mesmo estilo de título e espaçamento delas. Cobre RN-05.
- **CA-14** QUANDO o pacote é gerado ENTÃO ele NÃO DEVE trazer a página do catálogo, os estilos do catálogo nem o módulo de amostras de ícone feito para o catálogo, como hoje. Cobre RN-05.

Wiki

- **CA-15** QUANDO a wiki é lida depois da tarefa ENTÃO a lista de ícones do kit DEVE ter os 23 nomes em todas as páginas que a citam, sem GitHub nem LinkedIn na lista, e uma nota à parte, fora da lista, DEVE dizer que os dois ficam no portfólio por serem marcas. Cobre RN-02, RN-05, RN-11.
- **CA-16** QUANDO a wiki é lida depois da tarefa ENTÃO a página de desenvolvimento DEVE dizer que o catálogo mostra os ícones. Cobre RN-05.
- **CA-17** QUANDO a wiki é editada ENTÃO a edição DEVE ficar no clone local da wiki, com commit local, e o envio ao GitHub SÓ DEVE acontecer depois que a orchestrator avisar que o reviewer aprovou. Cobre RN-06.
- **CA-24** QUANDO as páginas do Icon, do Spinner e de fundamentos de ícones da wiki são lidas depois da tarefa ENTÃO o tamanho DEVE aparecer como "12 a 24 pixels", com os padrões 16 (ícone) e 14 (Spinner). Cobre RN-09, RN-10.
- **CA-18** QUANDO as páginas Home, Desenvolvimento, Roadmap-do-pacote-npm e Pontos-a-revisar da wiki são lidas depois da tarefa ENTÃO nenhuma DEVE dizer que a #9 (ou o catálogo, ou os componentes) está "em revisão", e elas DEVEM dizer que a #9 foi mesclada. Cobre RN-08.

## Critérios de sucesso

- Os 23 ícones do kit têm desenho e traço travados por teste, com prova registrada de que o teste falha quando um desenho ou o traço muda.
- O ícone e o Spinner aceitam de 12 a 24 pixels, com os testes de tamanho atualizados de forma explícita.
- O catálogo mostra os 23 ícones com nome, em 24 pixels, e a wiki não tem mais nenhuma página dizendo que o kit tem 14 ícones ou que a decisão sobre as marcas está em aberto.
- Gate de fase completo passando, sem nenhum ícone de marca no kit.

## Fora do escopo

- Incluir GitHub e LinkedIn no kit: decisão já tomada (RN-12 da #9).
- Mudar o portfólio para consumir os ícones do pacote: é outra tarefa.
- Ícones novos que o portfólio não tem: a lista fecha nos 23.
- Mudar como o componente de ícone guarda os desenhos (por exemplo, passá-los para dados puros): só entra se o caminho recomendado para o catálogo não funcionar, e mesmo assim com aprovação (ver Desenho).
- Tamanhos abaixo de 12 ou acima de 24 (RN-09).
- Separar o tipo de tamanho do Spinner do tipo do ícone: o usuário decidiu manter um tipo só (RN-10).
- Lint e formatador: o projeto não tem nenhum dos dois, nem fluxo de CI configurado.

## Desenho

### Estado de hoje (evidência)

- Referência da comparação: os ícones do portfólio no commit `5d26127` (25 de outubro de 2026), o mais recente que mexeu neles, sem alteração local. Nele há 25 nomes. Kit: 23. A diferença é só GitHub e LinkedIn.
- Os trechos de desenho dos 23 nomes comuns foram comparados por programa e são idênticos, assim como o invólucro do SVG (área 24 por 24, traço 2 na cor do texto, pontas e cantos arredondados, preenchimento só na estrela, escondido do leitor de tela, tamanho padrão 16).
- Testes atuais: `iconContract.test.tsx` fixa os 23 nomes e recusa as marcas; `Icon.test.tsx` confere traço, cor e invólucro só para `search`, e para os 23 só confere que existe algum desenho e que só a estrela é preenchida. Não há teste do desenho de cada nome.
- Catálogo: `buildCatalogHtml.ts` (puro `.ts`, testado com `node:test` e axe) monta cores, tipografia, espaço, raio e sombra. `scripts/buildCatalog.ts` roda com `node` puro, que apaga tipos mas não entende JSX, então não importa `Icon.tsx` nem `iconDrawings.tsx`.

### Peças e contratos

- **Valores esperados dos desenhos (T1):** uma tabela explícita no teste, com, para cada um dos 23 nomes, a lista ordenada de peças (tipo da peça e seus atributos), copiada à mão do portfólio no commit `5d26127`, nunca gerada a partir dos desenhos do kit. Não usar snapshot do Vitest: ele se regenera com `-u` e deixaria de provar a equivalência.
- **Amostras de ícone (contrato entre T2 e o catálogo):** uma lista de pares nome e marcação SVG, na ordem da lista de nomes do kit. Gerada por um módulo `.tsx` novo do catálogo que desenha cada `Icon` com `renderToStaticMarkup` (do `react-dom/server`, já instalado), com `size={24}`. Testada no Vitest.
- **Tamanho 24 (T0, contrato antes da T2):** `IconSize` (hoje `12 | 13 | ... | 20`, em `src/components/icon/IconSize.ts`) passa a `12 | 13 | ... | 24`. O tipo é usado pelo `Icon` (padrão 16) e pelo `Spinner` (padrão 14) e é exportado em `src/index.ts`, então o Spinner também vai de 12 a 24 (RN-10). Como a área de desenho é 24 por 24, o ícone em 24 aparece em escala 1:1.
- **Amostras em 24:** o módulo das amostras desenha cada `Icon` com `size={24}`. Não há regra no `catalog.css` que force o tamanho.
- **`buildCatalogHtml`:** recebe as amostras como segundo parâmetro opcional (lista vazia por padrão) e monta a seção de ícones. Continua puro `.ts`, testado com `node:test` e axe, sem saber de React.
- **`scripts/buildCatalog.ts`:** carrega o módulo `.tsx` das amostras pelo `runnerImport` do Vite (Vite 8 já é dependência de desenvolvimento) e passa o resultado ao `buildCatalogHtml`.

### Decisão técnica: como o catálogo obtém os desenhos

Recomendação: `runnerImport` do Vite no script do catálogo, como acima. Não pede dependência nova, não mexe no componente de ícone e o catálogo passa a mostrar exatamente o que o componente desenha.

Alternativas descartadas:

- Passar os desenhos para dados `.ts` puros e o componente desenhar a partir deles: resolve, mas refatora o componente de ícone além do que a issue pede.
- Ler o pacote gerado em `dist`: o catálogo passaria a depender de rodar o build antes, e o pacote não deve carregar nada do catálogo.

Risco: o `runnerImport` ainda não foi usado neste projeto. Por isso o primeiro passo da T2 é provar que `node scripts/buildCatalog.ts` consegue carregar um `.tsx` por ele. Se não conseguir, a T2 para e a orchestrator leva ao usuário a alternativa dos dados puros, como refatoração que precisa de aprovação.

## Plano de execução

Typecheck: medido em 0,42 s, não é lento. Fica no gate de cada tarefa.

O projeto não tem fluxo de CI, lint nem formatador. Os gates usam o que existe em `package.json`.

### Fases

- **Fase 1 (paralelo, depois da aprovação da especificação):** T0 [P] (Dev B) e T1 [P] (Dev A). Mexem em arquivos diferentes: a T0 no tipo de tamanho e nos testes de tamanho existentes, a T1 num teste novo de desenho.
  - Gate de fase: `npm run typecheck`, `npm test`, `npm run build` e `npm pack --dry-run`.
- **Fase 2 (depois do commit da T0):** T2 (Dev B). A T1 pode seguir em paralelo, se ainda não terminou.
  - Gate de fase: `npm run typecheck`, `npm test`, `npm run build`, `npm run catalog` e `npm pack --dry-run` (o pacote continua sem o catálogo).
- **Fase 3 (paralelo, depois das fases 1 e 2):** T4 [P] (Dev A) e T3 [P]. Ficam em repositórios diferentes. A T3 edita só o clone local da wiki, com commit local.
  - Gate de fase da T4: o mesmo da fase 1, mais a conferência contra o portfólio.
  - Gate de fase da T3: releitura das páginas alteradas e conferência dos links.
- **Depois da fase 3:** revisão do código e da wiki. O envio da wiki ao GitHub só acontece depois que a orchestrator avisar que o reviewer aprovou.

## Tarefas

### T0 [P] Levar o tamanho do ícone e do Spinner para 12 a 24

- **O quê:** o tipo de tamanho passa a aceitar de 12 a 24, para o ícone e para o Spinner, com os testes de tamanho atualizados de forma explícita.
- **Onde:** `src/components/icon/IconSize.ts`; testes `src/components/test/Icon.test.tsx`, `src/components/test/iconContract.test.tsx`, `src/components/test/Spinner.test.tsx` e o consumidor de `scripts/test/build.test.ts`.
- **Dev:** Dev B.
- **Modelo:** economico.
- **Depende de:** nada.
- **Reaproveita:** os testes de tipo e de tamanho que já existem.
- **Atende:** RN-09, RN-10; CA-19, CA-20, CA-21, CA-22, CA-23.
- **Pronto quando:**
  - O tipo é a união de 12 a 24 e recusa 11 e 25.
  - O ícone mede exatamente 12 e 24 nos limites; sem tamanho, 16.
  - O Spinner mede exatamente 12 e 24 nos limites e recusa 11 e 25; sem tamanho, 14.
  - O consumidor do pacote aceita `IconSize` 24 e continua recusando 99.
  - Gate passando.
- **Testes que mudam por decisão do usuário (não "para passar"), cada um citado no commit:**
  - `Icon.test.tsx`, "expõe os tipos de nome e de tamanho pela entrada pública": a união esperada passa a `12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24`.
  - `Icon.test.tsx`, "recusa ícone de marca, nome inexistente e tamanho fora de 12 a 20": o nome passa a citar "12 a 24", com recusa de 11 e 25 (no lugar de 21) e aceite de 24.
  - `Icon.test.tsx`, "mede exatamente %i pixels no limite": os limites passam de 12 e 20 para 12 e 24.
  - `iconContract.test.tsx`, "o tipo de tamanho vai de 12 a 20 e recusa 11 e 21": passa a "vai de 12 a 24 e recusa 11 e 25", aceitando 12, 16 e 24.
  - `Spinner.test.tsx`, "mede exatamente %i pixels no limite": os limites passam de 12 e 20 para 12 e 24, e entra a recusa de 11 e 25 no tipo.
- **Teste:** unitário (Vitest e typecheck) e integração (consumidor do pacote). Deve falhar primeiro: "o tipo de tamanho vai de 12 a 24" e a união esperada de 12 a 24, ambos acusados por `npm run typecheck`, porque o `expectTypeOf` só falha na checagem de tipos. O teste de medida em 24 passa já ao rodar, porque o componente não limita o tamanho em execução; o vermelho dele vem do typecheck ao passar `size={24}`. O vermelho vai no Status.
- **Gate:** `npm run typecheck`, os testes da tarefa, `npm test`. Lint e formatação não se aplicam.
- **Status:** feita (commit fe76f35; gate de fase: typecheck ok, vitest 210, node:test 171, build e catalog ok, npm pack --dry-run com 29 arquivos).

### T1 [P] Travar o desenho e o traço dos 23 ícones com teste

- **O quê:** teste que fixa, para cada um dos 23 ícones, as peças do desenho e o invólucro (área, traço, cor, pontas, preenchimento), com os valores do portfólio registrados no kit.
- **Onde:** `src/components/test/` (teste novo do desenho dos ícones e, se preciso, um arquivo de valores esperados ao lado dele). Não mexe em `src/components/icon/` nem em `Icon.tsx`, a não ser que a conferência ache diferença (CA-06).
- **Dev:** Dev A.
- **Modelo:** padrao.
- **Depende de:** nada.
- **Reaproveita:** `iconNames`, a função de renderizar ícone do `Icon.test.tsx` (copiar o padrão, sem refatorar o teste existente), Testing Library e Vitest.
- **Atende:** RN-01, RN-03, RN-04; CA-01, CA-02, CA-03, CA-04, CA-05.
- **Pronto quando:**
  - Para cada um dos 23 nomes, o teste compara as peças desenhadas, em ordem, por tipo e atributos, com a tabela esperada copiada do portfólio no commit `5d26127`.
  - Para cada um dos 23 nomes, o teste confere área `0 0 24 24`, traço `currentColor` de espessura 2, pontas e cantos `round` e preenchimento (só a estrela preenchida).
  - O teste confere que os nomes da tabela esperada são exatamente os da lista do kit.
  - As mutações abaixo foram feitas, cada uma derrubou pelo menos um teste e foram desfeitas sem commit.
  - Gate passando.
- **Teste:** unitário (Vitest). Teste de caracterização: nasce verde, porque os desenhos já estão certos, e isso deve ser dito no Status. A prova de que o teste testa algo vem de mutações temporárias, nunca commitadas, cada uma registrada no Status com o teste que falhou: (1) traço 1.5 no componente; (2) uma coordenada trocada em um desenho; (3) uma peça removida de um ícone com várias peças, como `mail`; (4) estrela sem preenchimento; (5) um nome a mais e um a menos na lista do kit.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm test`. Lint e formatação não se aplicam.
- **Status:** feita (commit 0d6b5c3; teste de caracterização, nasceu verde; prova pelas 5 mutações temporárias, não commitadas; gate de fase: typecheck ok, vitest 210, node:test 171, build e catalog ok, npm pack --dry-run com 29 arquivos).

### T2 Mostrar os ícones no catálogo

- **O quê:** seção "Ícones" no catálogo, com os 23 ícones em grade, em 24 pixels, e o nome de cada um, gerados a partir do componente de ícone do kit.
- **Onde:** `src/catalog/` (módulo `.tsx` novo das amostras, `buildCatalogHtml.ts`, `catalog.css`, testes em `src/catalog/test/`) e `scripts/buildCatalog.ts` com o teste em `scripts/test/buildCatalog.test.ts`.
- **Dev:** Dev B.
- **Modelo:** padrao.
- **Depende de:** T0 (o tamanho 24 precisa existir).
- **Reaproveita:** `Icon`, `iconNames`, `renderToStaticMarkup` do `react-dom`, `runnerImport` do Vite, `escapeHtml`, o padrão das seções do `buildCatalogHtml` (seção vazia não aparece) e o teste de axe do catálogo.
- **Atende:** RN-02, RN-03, RN-05, RN-07, RN-11; CA-08, CA-09, CA-10, CA-11, CA-12, CA-13, CA-14.
- **Pronto quando:**
  - Primeiro passo: `node scripts/buildCatalog.ts` carrega um módulo `.tsx` pelo `runnerImport`. Se não carregar, a tarefa para e a orchestrator é avisada (ver Desenho).
  - O módulo das amostras devolve 23 pares nome e marcação, na ordem da lista do kit, sem marca, e cada marcação é a do componente de ícone com `size={24}` (largura e altura 24).
  - O `buildCatalogHtml` com amostras monta a seção "Ícones" com cada desenho e o nome escapado ao lado; sem amostras, a seção não aparece; o resto da página fica igual.
  - O axe não acusa violação na página com a seção de ícones, e os desenhos ficam escondidos do leitor de tela.
  - A grade quebra em linhas em 375 pixels de largura, sem rolagem lateral, e usa o estilo de título e espaçamento das outras seções.
  - O `index.html` gerado pelo comando do catálogo tem 23 ícones de 24 pixels e nenhuma menção a `github` ou `linkedin`.
  - `npm pack --dry-run` continua sem o catálogo.
  - Gate passando.
- **Teste:** unitário (Vitest para as amostras, `node:test` para o `buildCatalogHtml`) e integração (`node:test` do comando do catálogo). Devem falhar primeiro: "as amostras trazem os 23 ícones do kit, sem marca" (módulo inexistente), "as amostras desenham cada ícone com 24 pixels", "mostra a seção de ícones com o nome de cada um" e "o catálogo gerado tem os 23 ícones".
- **Gate:** `npm run typecheck`, os testes da tarefa, `npm test`, `npm run catalog`. Lint e formatação não se aplicam.
- **Status:** feita (commit 3c08e92; gate de fase: typecheck ok, vitest 210, node:test 171, build e catalog ok, npm pack --dry-run com 29 arquivos; QA da Gabi passou CA-08, CA-09, CA-12 e CA-13).

### T3 [P] Publicar a lista final de ícones na wiki

- **O quê:** atualizar as páginas da wiki que citam a lista de ícones e o catálogo, e tirar das páginas Home e Desenvolvimento as menções à #9 "em revisão".
- **Onde:** só o clone local da wiki em `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`, hoje em `92e9666`, sem alteração local), com commit local. Páginas:
  - `Fundamentos-Temas-e-Icones`: "Nomes disponíveis no kit" passa de 14 para os 23 nomes, e sai a frase de que faltam 11.
  - `Fundamentos-Temas-e-Icones`: a tabela de atributos passa o tamanho para "12 a 24px".
  - `Componentes-que-faltam`: a seção "Ícones que faltam" passa a registrar que GitHub e LinkedIn ficam no portfólio, por decisão já tomada (RN-12 da #9), sem "vale decidir".
  - `Componente-Icon`: o tamanho passa a "12 a 24"; a lista dos 23 fica sem as marcas, e a nota de que GitHub e LinkedIn ficam no portfólio vem à parte, fora da lista.
  - `Componente-Spinner`: o tamanho passa a "12 a 24", com padrão 14.
  - `Roadmap-do-pacote-npm`: as menções à #9 "em revisão" (linhas 13, 35 a 38, 63, 64, 88 e 89 no clone de hoje) passam a dizer que ela foi mesclada.
  - `Pontos-a-revisar`: as menções à #9 "em revisão" (linhas 11 e 19) passam a dizer que ela foi mesclada e que os valores valem na `main`.
  - `Desenvolvimento`: a seção "O catálogo" passa a citar os ícones em grade, com nome, em 24 pixels. O aviso de estado no topo (linha 5) e as menções "na #9, em revisão" (linhas 116 e 118) passam a dizer que a #9 foi mesclada.
  - `Home`: a linha do código ("pull requests em revisão", linha 40) e a dos componentes ("em revisão na issue #9", linha 41) passam a dizer que estão mesclados.
- **Dev:** Dev A (ou quem a orchestrator indicar).
- **Modelo:** economico.
- **Depende de:** T0 e T2 (para descrever o tamanho e o catálogo como ficaram). A edição no clone local já está autorizada (RN-06).
- **Reaproveita:** o texto atual dessas páginas e a lista de nomes da T1.
- **Atende:** RN-02, RN-05, RN-06, RN-08, RN-09, RN-10, RN-11; CA-15, CA-16, CA-17, CA-18, CA-24.
- **Pronto quando:** as nove páginas atualizadas; nenhuma página com "14" ou "faltam 11" sobre ícones; nenhuma lista de ícones com GitHub ou LinkedIn; tamanho "12 a 24" no Icon, no Spinner e nos fundamentos; Home, Desenvolvimento, Roadmap-do-pacote-npm e Pontos-a-revisar sem "em revisão" sobre a #9; links conferidos; commit local no clone da wiki. O envio (push) fica para depois que a orchestrator avisar que o reviewer aprovou.
- **Teste:** nenhum.
- **Gate:** releitura das páginas alteradas e conferência dos links.
- **Status:** feita (9 páginas, commit local 07098f9 no clone da wiki, sem push; o envio espera a aprovação do reviewer).

### T4 [P] Conferência final contra o portfólio

- **O quê:** repetir a comparação dos 23 desenhos e do invólucro contra o portfólio e rodar o gate de fase completo.
- **Onde:** leitura do portfólio (`src/components/Icon.tsx` e `src/enum/iconNames.enum.ts`) e do kit; sem alterar nada, salvo correção pela CA-06.
- **Dev:** Dev A.
- **Modelo:** economico.
- **Depende de:** T0, T1 e T2.
- **Reaproveita:** a tabela esperada da T1.
- **Atende:** RN-01, RN-02, RN-04; CA-01, CA-02, CA-06, CA-07.
- **Pronto quando:**
  - O portfólio continua no commit `5d26127` para os ícones, ou, se mudou, a diferença foi levada à orchestrator antes de qualquer ajuste.
  - A tabela da T1 bate com o portfólio nos 23 nomes, e a única diferença de nomes é GitHub e LinkedIn.
  - Se algo diferir, um teste falhou antes da correção e a correção entrou com ele.
  - Gate de fase completo passando.
- **Teste:** nenhum novo, salvo correção pela CA-06 (aí o teste que reproduz a diferença vem primeiro).
- **Gate:** `npm run typecheck`, `npm test`, `npm run build`, `npm run catalog`, `npm pack --dry-run`.
- **Status:** feita (comparação sem diferença, sem commit).

## Achados

- **CA-12 e a issue #29:** o CA-12 vale para a grade de ícones, que passou no QA da Gabi. A página do catálogo a 375 px tem rolagem para os lados (largura de 393 px), mas isso já existia antes desta tarefa e é a issue #29, não uma regressão. Decisão da product-owner (Rika).
- **Divergência aceita pelo reviewer:** a T3 também corrigiu a página Aprendendo-com-Material-3-e-Apple-HIG, a menção à #8 no Roadmap e na Home e a página Pontos-a-revisar, além das previstas. O reviewer (Fábio) aceitou como excesso mínimo e coerente com a RN-08 e a RN-09.
- **Sugestões do reviewer, sem bloquear:**
  - o leitor de desenho do teste da T1 lê só os elementos que estão diretamente dentro do SVG;
  - a checagem de acessibilidade usa uma amostra montada à mão;
  - a borda da célula de ícone do catálogo tem 1px fixo e deve passar a usar o token de espessura de borda quando a #13 entrar.
- **Revisão:** o reviewer (Fábio) aprovou sem achado em aberto, com o último commit 9b28b98 e o commit da wiki 07098f9.

## Decisões

- **U-01 (respondida):** o catálogo mostra os ícones em grade, com o nome de cada um, em 24 pixels, pelo próprio componente com tamanho 24. Viraram RN-07 e RN-09.
- **U-02 (respondida):** a seção do catálogo e os testes de equivalência ficam em tarefas e commits separados (T1 e T2).
- **U-03 (respondida):** as linhas da wiki que dizem que a #9 está "em revisão" nas páginas Home e Desenvolvimento entram na T3. Virou RN-08 e CA-18.
- **U-04 (respondida):** Roadmap-do-pacote-npm e Pontos-a-revisar também entram na T3. Somadas à RN-08 e à CA-18.
- **P-01 (respondida):** a nota de GitHub e LinkedIn fica só na wiki, como texto à parte; a lista publicada na wiki e no catálogo não os contém. Virou RN-11.
- **Wiki (respondida):** a edição está autorizada só no clone local da wiki, com commit local. O envio ao GitHub espera o aviso da orchestrator de que o reviewer aprovou. Virou RN-06 e CA-17.
- **Tamanho 24 (decisão do usuário):** o ícone passa a aceitar 24, mudando a RN-14 da #9. Virou RN-09, com a T0.
- **U-05 (respondida):** o tamanho é um intervalo contínuo de 12 a 24. Virou RN-09.
- **U-06 (respondida):** o Spinner usa o mesmo tipo de tamanho do ícone. Virou RN-10.

## Dúvidas

### Para o usuário

Nenhuma.

### Para o product-owner

Nenhuma.
