# Adicionar ao filtro o modo de escolha única e o rolar até o botão focado

> Status: em-andamento
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/55-filtro-escolha-unica-e-rolagem-do-foco
> Criada em: 2026-12-17
> Aprovação: orchestrator, pela instrução do usuário de seguir o recomendado (2026-12-17)

Issue: #55

## Objetivo

O grupo de filtros do kit (FilterGroup) hoje só permite vários filtros ativos ao mesmo tempo. O portfólio filtra os projetos com um valor por grupo e põe os grupos numa barra própria que rola para os lados. Para migrar para o kit sem mudar o que a pessoa vê, ele precisa de duas coisas:

1. Um modo de escolha única, escolhido por propriedade, em que só um filtro fica ativo por vez e clicar em outro troca o ativo.
2. Que o botão que recebe o foco seja trazido para a parte visível, para quem navega pelo teclado não perder o botão de vista quando a barra de quem usa o kit rola para os lados.

Quem ganha: o portfólio, que deixa de manter a própria versão do filtro, e qualquer projeto que use o kit. Quem já usa o grupo de filtros hoje não percebe mudança no modo de vários; a única diferença é que o botão focado passa a ser trazido para a parte visível quando estava escondido.

As regras marcadas com **PROPOSTA** foram feitas para a designer (Rika) confirmar e estão listadas em Dúvidas (D-01 a D-05). Sem resposta dela, a orchestrator decidiu, pela instrução do usuário de seguir o recomendado, que a recomendação de cada uma é a base da implementação. Se a Rika divergir depois, a especificação é ajustada em commit novo e a implementação acompanha.

O formato de barra que rola dentro do próprio grupo, proposto na primeira versão desta especificação, foi retirado (ver Histórico).

## Regras

O que já existe e não pode mudar

- **RN-01** Sem as propriedades novas, o grupo funciona como hoje: vários filtros ativos ao mesmo tempo, o grupo pode ficar sem nenhum, a nova lista vem na ordem das opções, valor fora das opções é ignorado na tela e descartado da próxima lista, e o grupo quebra a linha quando os botões não cabem. A única mudança é a da RN-18. Fonte: issue #55 ("o que já funciona hoje continua igual por padrão") e orchestrator (RN-18).
- **RN-02** Nenhum texto vem do kit, em nenhum idioma: o nome do grupo e o rótulo de cada opção vêm de quem usa. Fonte: issue #55 e usuário (regra do kit desde a #15).
- **RN-03** O grupo funciona só com o teclado: Tab passa de um botão para o outro e Enter ou Espaço aciona o botão. Fonte: issue #55 e product-owner (regra do kit desde a #15).
- **RN-04** O ícone de confirmação ocupa o espaço em todos os botões, visível só no ativo e invisível nos demais, para o botão ter a mesma largura ativo ou não. Fonte: designer (decisão da #15).
- **RN-05** Passar o ponteiro sobre um filtro ativo não apaga o destaque dele (borda, fundo e texto do ativo continuam valendo). Fonte: designer (decisão da #15).
- **RN-06** Cada botão tem a altura mínima de toque do kit. Fonte: designer (decisão da #15).
- **RN-07** Com o movimento reduzido (pelo sistema ou pela escolha da pessoa no kit), as transições do botão somem. Fonte: designer (decisões da #15 e da #47).
- **RN-08** No modo de cores forçadas, o ativo continua diferente do inativo pela borda, pela espessura e pelo ícone, nunca só pela cor. Fonte: designer (decisão da #15).
- **RN-09** Os ícones são decorativos: o leitor de tela não os lê. Fonte: designer (decisão da #15).
- **RN-10** O grupo funciona com renderização no servidor: carregar e desenhar o componente não acessa a janela do navegador. Fonte: issue #15 e usuário.
- **RN-11** O grupo passa na verificação automática de acessibilidade sem violações, nos dois modos. Fonte: issue #15 e product-owner.

Modo de escolha única

- **RN-12** **PROPOSTA.** O modo é escolhido por uma propriedade de seleção com dois valores: "vários" (o padrão, igual a hoje) e "único". Fonte: issue #55; forma proposta pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-13** No modo único, no máximo um filtro fica ativo por vez. Clicar num filtro inativo o torna o único ativo; o grupo avisa quem usa com esse valor. Fonte: issue #55.
- **RN-14** **PROPOSTA.** No modo único, clicar no filtro ativo o mantém ativo por padrão, sem avisar quem usa. Uma propriedade "permitir nenhum" faz o clique no ativo desativá-lo, e o grupo avisa "sem valor". Fonte: issue #55 (a regra é escolhida por propriedade); padrão proposto pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-15** **PROPOSTA.** No modo único, quem usa o kit passa um valor só (ou nenhum) e recebe um valor só (ou "sem valor", quando permitir nenhum está ligado), e não uma lista. A checagem de tipos recusa combinar o modo único com uma lista, o modo de vários com um valor só e a opção "permitir nenhum" no modo de vários. Quem usa o kit não precisa de nenhuma conversão de tipo. Fonte: orchestrator (no molde do grupo de chips exclusivos); adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-16** **PROPOSTA.** O leitor de tela ouve o estado da mesma forma nos dois modos: cada botão diz se está ativo ou não. No modo único, só um botão é anunciado como ativo. Fonte: issue #55 (estado anunciado de forma coerente com o modo); forma proposta pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-17** No modo único, um valor recebido que não está entre as opções não deixa nenhum botão ativo, e clicar em qualquer filtro o torna o ativo. Fonte: mesma regra do modo de vários (RN-01), aplicada ao modo único.

Botão focado à vista

- **RN-18** **PROPOSTA.** Em qualquer modo, o botão que recebe o foco é trazido para a parte visível, rolando o mínimo necessário e sem animação, o que ajuda a barra de quem usa o kit quando ela rola para os lados. Funciona igual com o movimento reduzido ligado ou desligado. Fonte: issue #55 (botão focado sempre à vista, também com movimento reduzido); valer sempre foi decisão da orchestrator, seguindo a recomendação da designer.
- **RN-19** O grupo não tem formato que rola: ele sempre quebra a linha, como hoje. Quando há rolagem para os lados, ela é de uma barra de quem usa o kit. Fonte: orchestrator, seguindo a recomendação da designer (a barra que rola do portfólio é do site, e não há uso imediato para rolagem dentro do grupo).

Catálogo, wiki e histórico

- **RN-20** O catálogo mostra, funcionando de verdade, os dois modos. Fonte: issue #55 e orchestrator.
- **RN-21** A página do grupo de filtros na wiki descreve os dois modos, a regra do clique no ativo, quando usar cada um e o botão focado trazido à vista. A wiki é atualizada em commit local, sem envio, e enviada depois da mescla. Fonte: issue #55 e usuário (autorização de envio depois da mescla).
- **RN-22** O histórico de mudanças do pacote ganha uma linha só, na seção "Não publicado", dizendo o que o kit ganha: o modo de escolha única do grupo de filtros e o botão focado trazido para a parte visível. A seção "Não publicado" é a mesma que a #59 cria e que recebe as linhas das outras issues da rc.2. Fonte: orchestrator, pela instrução do usuário de seguir o recomendado.

## Critérios de aceite

Regressão do que já existe (modo de vários)

- **CA-01** QUANDO o grupo é usado sem as propriedades novas ENTÃO o sistema DEVE se comportar como hoje, com a única diferença do CA-21, e todos os testes do grupo de filtros que existiam antes desta tarefa (componente, renderização no servidor, estilo, regra efetiva de passagem do ponteiro sobre o ativo e amostra atual do catálogo) DEVEM passar sem nenhuma alteração. (RN-01, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09)
- **CA-02** QUANDO o modo "vários" é informado de forma explícita ENTÃO o sistema DEVE se comportar igual a quando nada é informado. (RN-01, RN-12)
- **CA-03** QUANDO o grupo está no modo de vários e uma pessoa aciona um filtro inativo e depois um ativo ENTÃO o sistema DEVE acrescentar e depois retirar só aquele filtro, avisando a lista na ordem das opções. (RN-01)
- **CA-04** QUANDO o grupo aparece em qualquer modo ENTÃO todo botão DEVE ter o ícone de confirmação ocupando o espaço, visível só no ativo e escondido do leitor de tela. (RN-04, RN-09)
- **CA-05** QUANDO o ponteiro passa sobre um filtro ativo, em qualquer modo ENTÃO o destaque do ativo DEVE continuar valendo. (RN-05)
- **CA-06** QUANDO o grupo aparece em qualquer modo ENTÃO cada botão DEVE ter a altura mínima de toque, perder as transições com o movimento reduzido e manter a diferença entre ativo e inativo no modo de cores forçadas. (RN-06, RN-07, RN-08)
- **CA-07** QUANDO o grupo aparece em qualquer modo ENTÃO o texto visível DEVE ser só o nome e os rótulos recebidos, sem nenhum texto do kit. (RN-02)

Modo de escolha única

- **CA-08** QUANDO o grupo está no modo único sem filtro ativo e a pessoa clica num filtro ENTÃO o sistema DEVE avisar quem usa com o valor desse filtro, uma vez. (RN-13)
- **CA-09** QUANDO o grupo está no modo único com um filtro ativo e a pessoa clica em outro ENTÃO o sistema DEVE avisar quem usa com o valor do novo filtro, uma vez, e nunca com uma lista. (RN-13, RN-15)
- **CA-10** QUANDO o grupo está no modo único, sem "permitir nenhum", e a pessoa clica no filtro ativo ENTÃO o filtro DEVE continuar ativo e o sistema NÃO DEVE avisar quem usa (recomendação da D-03). (RN-14)
- **CA-11** QUANDO o grupo está no modo único, com "permitir nenhum", e a pessoa clica no filtro ativo ENTÃO o sistema DEVE avisar quem usa com "sem valor", uma vez. (RN-14)
- **CA-12** QUANDO o grupo está no modo único, com "permitir nenhum", e a pessoa clica num filtro inativo ENTÃO o sistema DEVE avisar quem usa com o valor desse filtro, como sem a opção. (RN-13, RN-14)
- **CA-13** QUANDO o grupo está no modo único com um valor recebido ENTÃO o leitor de tela DEVE ouvir só esse botão como ativo e todos os outros como inativos, e o ícone de confirmação DEVE aparecer só nele. (RN-16, RN-04)
- **CA-14** QUANDO o grupo está no modo único e recebe "sem valor" ENTÃO nenhum botão DEVE ser anunciado como ativo. (RN-16)
- **CA-15** QUANDO o grupo está no modo único e recebe um valor que não está entre as opções ENTÃO nenhum botão DEVE ser anunciado como ativo, e QUANDO a pessoa clica num filtro ENTÃO o sistema DEVE avisar o valor desse filtro. (RN-17)
- **CA-16** QUANDO quem usa o kit combina o modo único com uma lista, o modo de vários com um valor só, ou "permitir nenhum" com o modo de vários ENTÃO a checagem de tipos DEVE recusar. QUANDO combina o modo único com um valor só e uma ação que recebe um valor (ou, com "permitir nenhum", uma ação que recebe um valor ou "sem valor") ENTÃO a checagem de tipos DEVE aceitar, sem conversão de tipo. (RN-15)
- **CA-17** QUANDO o grupo está no modo único e a pessoa usa o teclado ENTÃO Tab DEVE passar por todos os botões, na ordem, e Enter ou Espaço no botão com foco DEVE ter o mesmo efeito do clique (CA-08 a CA-12). (RN-03)
- **CA-18** QUANDO o grupo está no modo único e as opções vêm vazias ENTÃO o sistema DEVE não mostrar nada e não gerar erro, como no modo de vários. (RN-01)
- **CA-19** QUANDO o grupo está no modo único com um único filtro ENTÃO clicar nele, inativo, DEVE ativá-lo; clicar nele, ativo, DEVE seguir a regra de CA-10 ou CA-11, conforme "permitir nenhum". (RN-13, RN-14)
- **CA-20** QUANDO o grupo está no modo único, sem filtro ativo e com um filtro ativo, ENTÃO a verificação automática de acessibilidade DEVE passar sem violações. (RN-11)

Botão focado à vista

- **CA-21** QUANDO um botão do grupo recebe o foco, em qualquer modo e sem nenhuma propriedade extra ENTÃO o sistema DEVE pedir ao navegador, uma vez e no botão focado, que o traga para a parte visível, rolando o mínimo necessário na horizontal e na vertical e sem animação. (RN-18)
- **CA-22** QUANDO um botão recebe o foco com o movimento reduzido ligado (pelo sistema ou pela escolha no kit) ENTÃO o botão DEVE ser trazido para a parte visível da mesma forma, sem animação. (RN-18)
- **CA-23** QUANDO o grupo está dentro de uma barra de quem usa o kit que rola para os lados, e a pessoa navega por Tab até um botão escondido à direita e depois volta com Shift+Tab até um escondido à esquerda ENTÃO cada botão focado DEVE ficar à vista, com o contorno de foco visível. Conferido pelo QA no Chrome, numa página de teste ou no portfólio. (RN-18, RN-03)
- **CA-24** QUANDO o grupo tem um único filtro e ele recebe o foco ENTÃO o sistema DEVE trazê-lo à vista da mesma forma, sem erro. (RN-18)
- **CA-25** QUANDO o grupo é desenhado no servidor, em cada modo ENTÃO o sistema DEVE produzir o conteúdo esperado sem acessar a janela do navegador. (RN-10)
- **CA-26** QUANDO o grupo é desenhado, em qualquer modo ENTÃO ele DEVE continuar quebrando a linha, sem classe nem propriedade de formato que rola, e a checagem de tipos DEVE recusar uma propriedade de formato. (RN-19)

Tela

- **CA-27** QUANDO o grupo é visto num celular (a partir de 360 pixels de largura), em qualquer modo ENTÃO os botões DEVEM quebrar a linha como hoje, manter a altura mínima de toque, e a página NÃO DEVE ganhar rolagem lateral. Conferido pelo QA. (RN-06, RN-19)
- **CA-28** QUANDO o grupo no modo padrão é visto em tela de computador e em celular ENTÃO ele DEVE aparecer igual a antes desta mudança. Conferido pelo QA e pela designer. (RN-01)

Catálogo, wiki e histórico

- **CA-29** QUANDO alguém abre o catálogo ENTÃO DEVE encontrar a amostra atual do grupo de filtros (vários) como está, e duas amostras novas do modo único que funcionam de verdade: sem "permitir nenhum", começando com um filtro ativo; com "permitir nenhum", começando sem nenhum. Cada uma DEVE hidratar sem diferença entre o desenho do servidor e o do navegador, e o catálogo NÃO DEVE ter amostra de barra que rola. (RN-20)
- **CA-30** QUANDO alguém lê a página do grupo de filtros na wiki ENTÃO DEVE encontrar os dois modos, a regra do clique no ativo, o botão focado trazido à vista, um exemplo de cada modo, e não DEVE encontrar a orientação de usar outro componente para escolha única sem a ressalva nova, nem menção a um formato que rola dentro do grupo. (RN-21)
- **CA-31** QUANDO alguém lê o histórico de mudanças do pacote ENTÃO DEVE encontrar, na seção "Não publicado", uma linha só dizendo que o grupo de filtros ganhou o modo de escolha única e passou a trazer o botão focado para a parte visível, sem menção a barra que rola dentro do grupo, e as versões já publicadas DEVEM continuar como estão. (RN-22)

## Critérios de sucesso

- O portfólio consegue trocar o filtro próprio pelo do kit, com um valor por grupo dentro da barra que rola dele, sem mudança visível para a pessoa.
- Nenhum teste que existia antes desta tarefa foi alterado, e todos passam.
- Cada comportamento novo tem teste escrito antes e visto falhando pelo motivo certo.
- Checagem de tipos, suíte completa, build e geração do catálogo passam no fim de cada fase, as mesmas checagens que o CI roda.
- O QA confere no Chrome a navegação por Tab com o grupo numa barra que rola, com e sem movimento reduzido, em computador e celular.

## Fora do escopo

- Formato que rola dentro do grupo (propriedade de formato e classe de rolagem): proposto na primeira versão desta especificação e retirado por decisão da orchestrator, seguindo a recomendação da designer, porque a barra que rola do portfólio é do site e não há uso imediato no kit.
- Uma barra com vários grupos de filtros que rola como um todo, como a do portfólio: é de quem usa o kit.
- Navegação por setas dentro do grupo: não foi pedida; o teclado continua com Tab, Enter e Espaço.
- Trocar o papel do grupo para o de opções exclusivas (botões de rádio) no modo único: a proposta é manter os botões que dizem se estão ativos (RN-16).
- Rolar até o filtro ativo quando a página abre: não foi pedido; só o foco traz o botão para a parte visível.
- Contador de ativos e outros componentes do kit.
- Enviar a wiki: o envio é feito depois da mescla, por outra pessoa.

## Desenho

### Peças e contratos

| Peça | Papel | Contrato |
| --- | --- | --- |
| Componente | `src/components/FilterGroup.tsx`, `export default`, sem estado interno | Propriedades na seção abaixo. Testes em `src/components/test/FilterGroup.test.tsx` e `FilterGroup.server.test.ts` |
| Estilos | Bloco `uk-filter-group` de `src/styles/components.css` | Sem mudança em relação à `main`. Testes em `src/styles/test/filterGroup.test.ts` e `effectiveStyle.test.ts` sem mudança |
| Amostras do catálogo | `src/catalog/formSamples.tsx` | Amostra atual `filter-group` sem mudança. Duas amostras novas do modo único, com estado próprio e valor inicial fixo, com os nomes acrescentados à lista `sampleNames` de `src/catalog/test/formSamples.test.tsx` |
| Histórico | `CHANGELOG.md` na raiz | Uma linha na seção `## Não publicado` |
| Wiki | `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-FilterGroup.md` | Commit local só desse arquivo, sem envio |

### Contrato das propriedades (PROPOSTA de D-01 a D-04, adotada como base)

Comuns: `label: string` e `options: readonly Option<Value>[]`. Não há propriedade `layout`.

Por modo, tipo discriminado por `selection`, no molde do `RadioChipGroup`:

| Variante | `selection` | `allowNone` | `value` | `onChange` |
| --- | --- | --- | --- | --- |
| Vários (hoje) | ausente ou `"multiple"` | não aceito | `readonly Value[]` | `(next: Value[]) => void` |
| Único | `"single"` | ausente ou `false` | `Value \| undefined` | `(next: Value) => void` |
| Único, permitir nenhum | `"single"` | `true` | `Value \| undefined` | `(next: Value \| undefined) => void` |

- `selection` é obrigatório nas variantes de modo único.
- Decisão técnica do dev, registrada pela orchestrator: o componente declara uma assinatura sobrecarregada por variante sobre a união, para o auxiliar `renderGroup` do teste existente continuar sem alteração.
- Nenhuma conversão de tipo (`as`) no componente nem nos testes; o estreitamento é feito pelo discriminante.
- Quem usa `useState<string>` passa o `set` direto em `onChange` no modo único sem `allowNone`; com `allowNone`, `useState<string | undefined>`.

### Decisões técnicas

- **DT-01 Modo único:** ativo é `option.value === value`. Clique no inativo chama `onChange(option.value)`. Clique no ativo: com `allowNone`, `onChange(undefined)`; sem, nenhuma chamada (D-03). Valor fora das opções não marca nenhum botão.
- **DT-02 Foco à vista:** sempre, em qualquer modo, no `onFocus` de cada botão, `event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })`, como o portfólio faz hoje. Sem `behavior`: o padrão do navegador é rolar sem animação, a menos que o CSS de quem usa peça rolagem suave; o kit não pede. Por isso o comportamento é o mesmo com movimento reduzido. Chamado só dentro do evento, então o componente continua sem acessar a janela ao carregar (RN-10). Vale para qualquer foco (D-05); se a designer pedir que só o foco por teclado role, ver o risco R-02.
- **DT-03 Teclado nos testes:** o projeto não tem biblioteca de simulação de teclado. Os testes provam que os botões são nativos, recebem foco e respondem ao clique (o navegador transforma Enter e Espaço em clique no botão nativo); a navegação real por Tab fica com o QA (D-06 da #15).
- **DT-04 Rolagem nos testes:** o jsdom não tem `scrollIntoView` e não rola. O teste define um dublê em `HTMLElement.prototype.scrollIntoView` (com `vi.fn()`, restaurado ao fim de cada teste), foca o botão e confere a chamada exata `{ block: "nearest", inline: "nearest" }`, sem `behavior`, uma vez e no botão focado. A rolagem real fica com o QA no Chrome.

### Nomes das classes

Nenhuma classe nova. As existentes (`uk-filter-group`, `uk-filter-group__button`, `uk-filter-group__check`) não mudam.

### Riscos técnicos

- **R-01 Teste de tipos contra a união:** o teste "recusa nome, opções, valor ou ação faltando" usa `ComponentProps<typeof FilterGroup>` e `Omit`. Ele precisa continuar passando sem alteração; se não passar, o dev para e avisa a orchestrator em vez de mexer no teste.
- **R-02 Foco por teclado ou por clique:** o jsdom não distingue foco por teclado de foco por clique, e o Safari não foca botão no clique. Se a designer pedir rolagem só no foco por teclado, a decisão técnica muda (conferir `:focus-visible` no evento) e o teste precisa de outra estratégia; a especificação é atualizada antes.
- **R-03 Amostras e hidratação:** amostras novas só com valores iniciais fixos, para o desenho do servidor e o do navegador baterem.

## Plano de execução

Preparação: rode `npm ci` na worktree antes de qualquer tarefa, se as dependências ainda não estiverem lá. A checagem de tipos foi medida em 0,5 segundo no repositório principal (especificação da #15), então não é lenta e fica em todo gate de tarefa. O projeto não tem formatador nem linter configurados: formatação e lint ficam como "não se aplica". O CI roda checagem de tipos, build, testes de lógica, testes de componentes e geração do catálogo; o gate de fase usa as mesmas checagens.

Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

Um dev só (dev-frontend). As reversões do formato que rola entram em commits novos, sem reescrever o histórico da branch. T2 mexe no mesmo componente e arquivo de teste de T1. A reversão da T3 mexe só no arquivo de estilos e nos testes de estilo, então pode rodar ao mesmo tempo que T2. T4 e T6 mexem em arquivos que nenhuma outra tarefa toca e podem rodar ao mesmo tempo, mas o texto delas depende do que T2 entrega. T5 descreve o que foi entregue e espera T4. Cada mudança de comportamento vira um commit com teste e código juntos, com o teste escrito primeiro e visto falhando.

As tarefas seguem as recomendações das D-01 a D-05 sem esperar a resposta da designer (decisão da orchestrator, pela instrução do usuário de seguir o recomendado). Se a Rika divergir, a especificação é ajustada em commit novo e a tarefa afetada é refeita a partir dela.

- **Fase 1:** T2 [P] (refazer sem `layout`, foco sempre à vista) e T3 [P] (reverter o estilo do formato que rola). T1 já está feita.
  - Gate de fase: `npm run typecheck`, `npm run build`, `npm test` (testes de lógica e de componentes), `npm run catalog`.
- **Fase 2:** T4 [P] (tirar a amostra que rola) e T6 [P] (tirar o texto da barra que rola do histórico).
  - Gate de fase: o mesmo da Fase 1, mais `git diff main -- src/styles/components.css src/styles/test` vazio (o estilo volta a ser o da `main`). Depois, validação da designer, conferência do QA (CA-23, CA-27, CA-28) e revisão.
- **Fase 3 (wiki, só depois do aviso da orchestrator):** T5.
  - Gate de fase: releitura da página e `git show --stat HEAD` no clone da wiki.

## Tarefas

### T1 Modo de escolha única no grupo de filtros

- **O quê:** acrescentar ao grupo de filtros o modo único, com a opção "permitir nenhum", no tipo discriminado do Desenho, mantendo o modo de vários como padrão.
- **Onde:** `src/components/FilterGroup.tsx`, `src/components/test/FilterGroup.test.tsx`, `src/components/test/FilterGroup.server.test.ts`.
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** o tipo discriminado por `allowNone` do `RadioChipGroup` como modelo, o `renderGroup` e o `runAxe` dos testes atuais, e o `renderOnServer`.
- **Atende:** RN-01 a RN-04, RN-09 a RN-17; CA-01 a CA-04, CA-07 a CA-20, CA-25.
- **Pronto quando:**
  - Testes novos cobrem: CA-02; CA-08, CA-09 (avisa um valor, nunca lista); CA-10 (clicar no ativo não chama a ação); CA-11, CA-12; CA-13 (só um `aria-pressed="true"` e ícone visível só nele pela classe); CA-14; CA-15 (valor fora das opções); CA-17 (botões nativos, focáveis, na ordem); CA-18 (opções vazias não renderizam nada); CA-19 (um único filtro, com e sem "permitir nenhum"); CA-20 (verificação de acessibilidade sem e com ativo); CA-16 por `expectTypeOf`.
  - Teste de servidor novo para o modo único com um ativo.
  - Nenhum teste existente do arquivo foi alterado; todos passam (CA-01).
  - Nenhuma conversão de tipo no componente nem nos testes.
  - Commit: `Feat :sparkles: [#55] Adiciona o modo de escolha única ao FilterGroup`.
- **Teste:** unitário (Vitest), de tipos e `node:test`. Deve falhar primeiro: "no modo único, clicar num filtro inativo avisa só o valor dele".
- **Gate:** `npm run typecheck`, `npx vitest run src/components/test/FilterGroup.test.tsx`, `node --test src/components/test/FilterGroup.server.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit a42730b; a evidência do gate não foi relatada à sdd).

### T2 [P] Trazer o botão focado para a parte visível

- **O quê:** tirar a propriedade `layout` e a classe `uk-filter-group--scroll` do componente e fazer o foco em qualquer botão, em qualquer modo, trazê-lo para a parte visível.
- **Onde:** `src/components/FilterGroup.tsx`, `src/components/test/FilterGroup.test.tsx`, `src/components/test/FilterGroup.server.test.ts`.
- **Dev:** dev-frontend.
- **Depende de:** T1 (feita).
- **Reaproveita:** o que o commit 7ce9d51 já entregou (a chamada no foco, a constante das opções de rolagem e o dublê de `scrollIntoView` nos testes); a técnica de DT-04.
- **Atende:** RN-01, RN-10, RN-18, RN-19; CA-01, CA-21, CA-22 (pela chamada sem animação), CA-24, CA-25, CA-26.
- **Pronto quando:**
  - Testes cobrem: sem nenhuma propriedade extra, focar um botão chama `scrollIntoView` uma vez, no botão focado, com exatamente `{ block: "nearest", inline: "nearest" }`, no modo de vários e no modo único (CA-21, CA-22); um único filtro focado (CA-24); o contêiner tem só a classe `uk-filter-group` (CA-26); a checagem de tipos recusa `layout` (CA-26, por `expectTypeOf`).
  - Teste de servidor sem `layout`, nos dois modos, sem acessar a janela (CA-25).
  - Os testes que o commit 7ce9d51 criou para o formato que rola (classe modificadora, "com wrap não rola" e teste de servidor com `layout`) saem ou passam a esperar o novo comportamento, por mudança de escopo registrada no Histórico, e não para passar. Os testes que existiam antes desta tarefa não mudam.
  - O teste novo que deve falhar primeiro é visto falhando contra o 7ce9d51 (que só rola com `layout="scroll"`).
  - O dublê de `scrollIntoView` é restaurado ao fim de cada teste.
  - Commit: `Feat :sparkles: [#55] Traz o filtro focado para a parte visível em qualquer formato` (ou mensagem equivalente no padrão).
- **Teste:** unitário (Vitest), de tipos e `node:test`. Deve falhar primeiro: "focar um filtro sem propriedade extra o traz para a parte visível".
- **Gate:** `npm run typecheck`, `npx vitest run src/components/test/FilterGroup.test.tsx`, `node --test src/components/test/FilterGroup.server.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** em-andamento (o commit 7ce9d51 entregou a rolagem só com `layout="scroll"`; a retirada do `layout` e o foco sempre à vista entram em commit novo).

### T3 [P] Estilo do formato que rola (retirada)

- **O quê:** desfazer o estilo da classe `uk-filter-group--scroll` e os testes de estilo que vieram com ele, voltando o estilo do grupo ao da `main`.
- **Onde:** `src/styles/components.css` (bloco `uk-filter-group`), `src/styles/test/filterGroup.test.ts`, `src/styles/test/effectiveStyle.test.ts`.
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** o commit a0c7d80, a desfazer (por exemplo, com `git revert a0c7d80`).
- **Atende:** RN-19; CA-01, CA-05, CA-06, CA-26.
- **Pronto quando:**
  - `git diff main -- src/styles/components.css src/styles/test/filterGroup.test.ts src/styles/test/effectiveStyle.test.ts` sai vazio.
  - Os testes de estilo e de regra efetiva passam.
  - Commit: `Revert :rewind: [#55] Retira o estilo da barra de filtros que rola` (ou a mensagem do `git revert` no padrão).
- **Teste:** nenhum novo; os testes de estilo da `main` cobrem.
- **Gate:** `npm run typecheck`, `node --test src/styles/test/filterGroup.test.ts src/styles/test/effectiveStyle.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** em-andamento (o commit a0c7d80 entregou o estilo, que sai do escopo; a reversão entra em commit novo).

### T4 [P] Amostras do catálogo para o modo único

- **O quê:** deixar no catálogo só as duas amostras novas do modo único (com e sem "permitir nenhum"), tirando a amostra da barra que rola, e mantendo a amostra atual como está.
- **Onde:** `src/catalog/formSamples.tsx`, `src/catalog/test/formSamples.test.tsx`.
- **Dev:** dev-frontend.
- **Depende de:** T2 (sem `layout`, a amostra que rola não compila).
- **Reaproveita:** o que o commit 4dc4881 já entregou para o modo único.
- **Atende:** RN-20; CA-27, CA-28, CA-29.
- **Pronto quando:**
  - Valores iniciais (U-01): a amostra do modo único sem "permitir nenhum" começa com um filtro ativo, de valor fixo; a amostra com "permitir nenhum" começa sem nenhum ativo. Testes conferem esse estado inicial.
  - A amostra que rola sai do catálogo, da lista `sampleNames` e dos testes, por mudança de escopo.
  - Testes: no modo único, clicar em outro filtro troca o ativo e só um fica ativo; sem "permitir nenhum", clicar no ativo o mantém; com "permitir nenhum", clicar no ativo deixa o grupo sem ativo; as duas hidratam sem aviso de diferença.
  - A amostra `filter-group` e o teste dela não mudam.
  - Commit: `Feat :sparkles: [#55] Retira do catálogo a amostra da barra de filtros que rola` (ou mensagem equivalente no padrão).
- **Teste:** integração (Vitest, hidratação no jsdom).
- **Gate:** `npm run typecheck`, `npx vitest run src/catalog/test/formSamples.test.tsx`, `npm run catalog`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** em-andamento (o commit 4dc4881 entregou as amostras com a da barra que rola; a retirada entra em commit novo).

### T5 Página do grupo de filtros na wiki

- **O quê:** atualizar a página do grupo de filtros na wiki com os dois modos, a regra do clique no ativo e o botão focado trazido à vista.
- **Onde:** `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-FilterGroup.md` (só esse arquivo).
- **Dev:** dev-frontend.
- **Depende de:** T4 e o aviso da orchestrator (a wiki descreve o que foi entregue e aprovado).
- **Reaproveita:** as seções existentes da página.
- **Atende:** RN-21; CA-30.
- **Pronto quando:**
  - A frase de abertura deixa de dizer só "vários ativos ao mesmo tempo".
  - "Quando não usar" deixa de mandar usar o grupo de chips exclusivos para escolha única sem ressalva: diz quando preferir o filtro no modo único e quando o grupo de chips exclusivos.
  - "Propriedades" ganha a seleção e o "permitir nenhum", com o tipo de `value` e de `onChange` em cada modo. Nenhuma menção a `layout`.
  - "Aparência" continua dizendo que o grupo quebra a linha, sem rolagem lateral.
  - "Acessibilidade" diz que no modo único só um botão é anunciado como ativo e que o botão focado é trazido para a parte visível, também com movimento reduzido, o que ajuda quando o grupo está numa barra que rola.
  - "Exemplo" ganha um exemplo do modo único começando com um filtro ativo de valor fixo, e um com "permitir nenhum" começando sem nenhum ativo (U-01).
  - Antes de editar, `git pull --rebase` e `git diff HEAD -- Componente-FilterGroup.md` no clone. Commit local só do arquivo, `git commit -m "Docs :bulb: [#55] ..." -- Componente-FilterGroup.md`, sem envio.
  - `git show --stat HEAD` no clone mostra só `Componente-FilterGroup.md`.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura da página conferindo cada item acima e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico.
- **Status:** pendente.

### T6 [P] Linha do histórico de mudanças

- **O quê:** deixar uma linha só na seção "Não publicado" do histórico de mudanças, dizendo que o grupo de filtros ganhou o modo de escolha única e passou a trazer o botão focado para a parte visível, sem falar de barra que rola.
- **Onde:** `CHANGELOG.md` na raiz.
- **Dev:** dev-frontend.
- **Depende de:** T2 (a linha descreve o que foi entregue).
- **Reaproveita:** o commit d446b87, que já criou a seção e a linha.
- **Atende:** RN-22; CA-31.
- **Pronto quando:**
  - A linha deixa de citar a barra que rola e continua sendo uma só, em linguagem simples, sem caminho de arquivo nem código.
  - A seção `## Não publicado` mantém esse título exato, para a mescla com a #59 e as outras issues da rc.2 ser só de soma de linhas.
  - A seção da versão 1.1.0-rc.1 não muda, e o teste de documentação do pacote passa sem alteração.
  - Commit: `Docs :bulb: [#55] Ajusta no histórico a linha do filtro de escolha única`.
- **Teste:** nenhum novo (só documentação); o teste existente da documentação do pacote cobre o histórico.
- **Gate:** `npm run typecheck` e `node --test scripts/test/packageDocs.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** em-andamento (o commit d446b87 entregou a linha citando a barra que rola; o ajuste entra em commit novo).

## Histórico

- 2026-12-17, aprovação: a especificação foi aprovada pela orchestrator, pela instrução do usuário de seguir o recomendado, com as recomendações das dúvidas da designer como base.
- 2026-12-17, entregas antes da mudança de escopo: T1 (a42730b), T2 com `layout` (7ce9d51), T3 (a0c7d80), T4 com a amostra que rola (4dc4881) e a linha do histórico de mudanças com a barra que rola (d446b87).
- 2026-12-17, mudança de escopo (decisão da orchestrator, seguindo a recomendação da designer): sai o formato que rola dentro do grupo (propriedade `layout`, classe `uk-filter-group--scroll` e o estilo dela), proposto pela sdd na primeira versão desta especificação. Motivo: a barra que rola do portfólio é externa e do site, e não há uso imediato no kit. Saem também as dúvidas D-06 e D-07 (folga do contorno e pontas da barra), a decisão técnica da folga da barra, as regras e critérios ligados ao formato, a T3 (vira reversão), a amostra que rola do catálogo e o texto da barra que rola no histórico de mudanças e na wiki. O foco que traz o botão para a parte visível passa a valer sempre, em qualquer modo, porque ajuda a barra externa do portfólio; com isso, o critério que dizia que o formato padrão não rola ao receber foco foi invertido. Os critérios foram renumerados sem buracos (CA-01 a CA-31) e as regras também (RN-01 a RN-22). Ficam a seleção (vários ou único), o "permitir nenhum" e as assinaturas sobrecarregadas. As reversões entram em commits novos da orchestrator ou do dev, sem reescrever a branch.

## Dúvidas

Para a designer (Rika), sobre as propostas

Sem resposta da Rika até a aprovação, cada uma segue a recomendação abaixo, que é a base da implementação (decisão da orchestrator, pela instrução do usuário de seguir o recomendado). Continuam abertas para a Rika: se ela divergir, a especificação é ajustada em commit novo.

- **D-01** Confirma a propriedade de seleção com "vários" (padrão) e "único", e o tipo discriminado do Desenho, sem conversões de tipo? (RN-12, RN-15) Recomendação seguida: sim.
- **D-02** No modo único sem "permitir nenhum", o grupo pode começar sem nenhum ativo (o valor pode faltar), mesmo que depois do primeiro clique nunca volte a ficar sem? O grupo de chips exclusivos, ao contrário, exige um valor nesse caso. (RN-15) Recomendação seguida: pode começar sem ativo.
- **D-03** No modo único sem "permitir nenhum", clicar no filtro ativo mantém o filtro ativo (RN-14). Nesse clique, o grupo não avisa quem usa ou avisa de novo o mesmo valor? (CA-10) Recomendação seguida: não avisa.
- **D-04** Confirma manter os botões que dizem se estão ativos no modo único, com só um anunciado como ativo, em vez de trocar para o papel de opções exclusivas? (RN-16) Recomendação seguida: sim.
- **D-05** Trazer o botão à vista vale para qualquer foco ou só para o foco pelo teclado? Se for só pelo teclado, o desenho e o teste mudam (R-02). (RN-18) Recomendação seguida: qualquer foco, como o portfólio faz hoje.

Para o product-owner

- Nenhuma além das propostas acima, que a designer confirma.

Só o usuário responde

- Nenhuma.

Decididas

- **U-01** (decidida pela instrução do usuário de seguir o recomendado) A amostra do modo único sem "permitir nenhum" começa com um filtro ativo, de valor inicial fixo; a amostra com "permitir nenhum" começa sem nenhum ativo. O exemplo da wiki segue o mesmo. Isso vale para o catálogo e a wiki e não decide a D-02.
  - Confirmada pelo que o portfólio faz hoje (lido pela orchestrator e conferido pela sdd no filtro, na barra de filtros e no controle de filtros dos projetos do portfólio): o filtro de tipo tem uma opção "todos", começa com um valor ativo e mantém o valor ao clicar de novo no ativo, o que equivale ao modo único sem "permitir nenhum"; o filtro de categoria começa sem valor e desativa ao clicar no ativo, o que equivale ao modo único com "permitir nenhum".
  - O portfólio traz o botão para a parte visível em todo foco, rolando o mínimo necessário e sem animação, coerente com a D-05 e o DT-02. Lá quem rola é a barra que contém os dois grupos, e não cada grupo; trazer o botão para a parte visível rola também essa barra.
