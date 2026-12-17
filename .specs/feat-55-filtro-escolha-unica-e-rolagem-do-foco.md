# Adicionar ao filtro o modo de escolha única e o rolar até o botão focado

> Status: aprovada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/55-filtro-escolha-unica-e-rolagem-do-foco
> Criada em: 2026-12-17
> Aprovação: orchestrator, pela instrução do usuário de seguir o recomendado (2026-12-17)

Issue: #55

## Objetivo

O grupo de filtros do kit (FilterGroup) hoje só permite vários filtros ativos ao mesmo tempo e sempre quebra a linha quando os botões não cabem. O portfólio filtra os projetos com um valor por grupo e usa uma barra de filtros que rola para os lados; para migrar para o kit sem mudar o que a pessoa vê, ele precisa de duas coisas novas, as duas escolhidas por propriedade:

1. Um modo de escolha única, em que só um filtro fica ativo por vez e clicar em outro troca o ativo.
2. Um formato de barra em uma linha que rola para os lados, em que o botão que recebe o foco pelo teclado é trazido para a parte visível.

Quem ganha: o portfólio, que deixa de manter a própria versão do filtro, e qualquer projeto que use o kit. Quem já usa o grupo de filtros hoje não percebe mudança nenhuma: sem as propriedades novas, tudo continua como está.

As regras marcadas com **PROPOSTA** foram feitas para a designer (Rika) confirmar e estão listadas em Dúvidas (D-01 a D-07). Sem resposta dela, a orchestrator decidiu, pela instrução do usuário de seguir o recomendado, que a recomendação de cada uma é a base da implementação. Se a Rika divergir depois, a especificação é ajustada em commit novo e a implementação acompanha.

## Regras

O que já existe e não pode mudar

- **RN-01** Sem as propriedades novas, o grupo funciona exatamente como hoje: vários filtros ativos ao mesmo tempo, o grupo pode ficar sem nenhum, a nova lista vem na ordem das opções, valor fora das opções é ignorado na tela e descartado da próxima lista, e o grupo quebra a linha quando os botões não cabem. Fonte: issue #55 ("o que já funciona hoje continua igual por padrão").
- **RN-02** Nenhum texto vem do kit, em nenhum idioma: o nome do grupo e o rótulo de cada opção vêm de quem usa. Fonte: issue #55 e usuário (regra do kit desde a #15).
- **RN-03** O grupo funciona só com o teclado: Tab passa de um botão para o outro e Enter ou Espaço aciona o botão. Fonte: issue #55 e product-owner (regra do kit desde a #15).
- **RN-04** O ícone de confirmação ocupa o espaço em todos os botões, visível só no ativo e invisível nos demais, para o botão ter a mesma largura ativo ou não. Fonte: designer (decisão da #15).
- **RN-05** Passar o ponteiro sobre um filtro ativo não apaga o destaque dele (borda, fundo e texto do ativo continuam valendo). Fonte: designer (decisão da #15).
- **RN-06** Cada botão tem a altura mínima de toque do kit. Fonte: designer (decisão da #15).
- **RN-07** Com o movimento reduzido (pelo sistema ou pela escolha da pessoa no kit), as transições do botão somem. Fonte: designer (decisões da #15 e da #47).
- **RN-08** No modo de cores forçadas, o ativo continua diferente do inativo pela borda, pela espessura e pelo ícone, nunca só pela cor. Fonte: designer (decisão da #15).
- **RN-09** Os ícones são decorativos: o leitor de tela não os lê. Fonte: designer (decisão da #15).
- **RN-10** O grupo funciona com renderização no servidor: carregar e desenhar o componente não acessa a janela do navegador. Fonte: issue #15 e usuário.
- **RN-11** O grupo passa na verificação automática de acessibilidade sem violações, em todos os modos e formatos. Fonte: issue #15 e product-owner.

Modo de escolha única

- **RN-12** **PROPOSTA.** O modo é escolhido por uma propriedade de seleção com dois valores: "vários" (o padrão, igual a hoje) e "único". Fonte: issue #55; forma proposta pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-13** No modo único, no máximo um filtro fica ativo por vez. Clicar num filtro inativo o torna o único ativo; o grupo avisa quem usa com esse valor. Fonte: issue #55.
- **RN-14** **PROPOSTA.** No modo único, clicar no filtro ativo o mantém ativo por padrão. Uma propriedade "permitir nenhum" faz o clique no ativo desativá-lo, e o grupo avisa "sem valor". Fonte: issue #55 (a regra é escolhida por propriedade); padrão proposto pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-15** **PROPOSTA.** No modo único, quem usa o kit passa um valor só (ou nenhum) e recebe um valor só (ou "sem valor", quando permitir nenhum está ligado), e não uma lista. A checagem de tipos recusa combinar o modo único com uma lista, o modo de vários com um valor só e a opção "permitir nenhum" no modo de vários. Quem usa o kit não precisa de nenhuma conversão de tipo. Fonte: orchestrator (no molde do grupo de chips exclusivos); adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-16** **PROPOSTA.** O leitor de tela ouve o estado da mesma forma nos dois modos: cada botão diz se está ativo ou não. No modo único, só um botão é anunciado como ativo. Fonte: issue #55 (estado anunciado de forma coerente com o modo); forma proposta pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-17** No modo único, um valor recebido que não está entre as opções não deixa nenhum botão ativo, e clicar em qualquer filtro o torna o ativo. Fonte: mesma regra do modo de vários (RN-01), aplicada ao modo único.

Barra que rola para os lados

- **RN-18** **PROPOSTA.** O formato da barra é escolhido por uma propriedade de disposição com dois valores: "quebrar linha" (o padrão, igual a hoje) e "rolar" (uma linha só, com rolagem para os lados quando os botões não cabem). Fonte: issue #55; forma proposta pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-19** **PROPOSTA.** No formato "rolar", o botão que recebe o foco é trazido para a parte visível da barra, rolando o mínimo necessário e sem animação. Funciona igual com o movimento reduzido ligado ou desligado. Fonte: issue #55 (botão focado sempre à vista, também com movimento reduzido); forma proposta pela orchestrator; adotada como base pela recomendação, aberta à confirmação da designer.
- **RN-20** No formato "quebrar linha", o grupo não rola sozinho ao receber foco: o comportamento é o de hoje. Fonte: issue #55 (RN-01).
- **RN-21** O modo (vários ou único) e o formato (quebrar linha ou rolar) são independentes: qualquer combinação dos dois vale. Fonte: issue #55 (as duas mudanças são pedidas separadamente, cada uma por propriedade).

Catálogo e wiki

- **RN-22** O catálogo mostra, funcionando de verdade, os dois modos e os dois formatos. Fonte: issue #55 e orchestrator.
- **RN-23** A página do grupo de filtros na wiki descreve os dois modos, a regra do clique no ativo, o formato que rola e quando usar cada um. A wiki é atualizada em commit local, sem envio, e enviada depois da mescla. Fonte: issue #55 e usuário (autorização de envio depois da mescla).
- **RN-24** O histórico de mudanças do pacote ganha uma linha só, na seção "Não publicado", dizendo o que o kit ganha: o modo de escolha única do grupo de filtros e a barra que rola trazendo o botão focado para a parte visível. A seção "Não publicado" é a mesma que a #59 cria e que recebe as linhas das outras issues da rc.2. Fonte: orchestrator, pela instrução do usuário de seguir o recomendado.

## Critérios de aceite

Regressão do que já existe (modo de vários, formato que quebra a linha)

- **CA-01** QUANDO o grupo é usado sem as propriedades novas ENTÃO o sistema DEVE se comportar exatamente como hoje, e todos os testes atuais do grupo de filtros (componente, renderização no servidor, estilo, regra efetiva de passagem do ponteiro sobre o ativo e amostra atual do catálogo) DEVEM passar sem nenhuma alteração. (RN-01, RN-04, RN-05, RN-06, RN-07, RN-08, RN-09)
- **CA-02** QUANDO o modo "vários" é informado de forma explícita ENTÃO o sistema DEVE se comportar igual a quando nada é informado. (RN-01, RN-12)
- **CA-03** QUANDO o grupo está no modo de vários e uma pessoa aciona um filtro inativo e depois um ativo ENTÃO o sistema DEVE acrescentar e depois retirar só aquele filtro, avisando a lista na ordem das opções. (RN-01)
- **CA-04** QUANDO o grupo aparece em qualquer modo e formato ENTÃO todo botão DEVE ter o ícone de confirmação ocupando o espaço, visível só no ativo e escondido do leitor de tela. (RN-04, RN-09)
- **CA-05** QUANDO o ponteiro passa sobre um filtro ativo, em qualquer modo e formato ENTÃO o destaque do ativo DEVE continuar valendo. (RN-05)
- **CA-06** QUANDO o grupo aparece em qualquer modo e formato ENTÃO cada botão DEVE ter a altura mínima de toque, perder as transições com o movimento reduzido e manter a diferença entre ativo e inativo no modo de cores forçadas. (RN-06, RN-07, RN-08)
- **CA-07** QUANDO o grupo aparece em qualquer modo e formato ENTÃO o texto visível DEVE ser só o nome e os rótulos recebidos, sem nenhum texto do kit. (RN-02)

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

Barra que rola para os lados

- **CA-21** QUANDO o grupo está no formato "rolar" e os botões não cabem na largura ENTÃO os botões DEVEM ficar todos em uma linha, sem quebrar, e a barra DEVE rolar para os lados sem empurrar a largura da página. (RN-18)
- **CA-22** QUANDO o grupo está no formato "rolar" e um botão recebe o foco ENTÃO o sistema DEVE pedir ao navegador que traga esse botão para a parte visível, rolando o mínimo necessário na horizontal e na vertical e sem animação, uma vez por foco. (RN-19)
- **CA-23** QUANDO o grupo está no formato "rolar" com o movimento reduzido ligado (pelo sistema ou pela escolha no kit) ENTÃO o botão focado DEVE ser trazido para a parte visível da mesma forma, sem animação. (RN-19)
- **CA-24** QUANDO o grupo está no formato "quebrar linha" (informado ou padrão) e um botão recebe o foco ENTÃO o sistema NÃO DEVE pedir rolagem nenhuma. (RN-20)
- **CA-25** QUANDO o grupo está no formato "rolar" e a pessoa navega por Tab até um botão escondido à direita, e depois volta com Shift+Tab até um escondido à esquerda ENTÃO cada botão focado DEVE ficar à vista, com o contorno de foco visível. Conferido pelo QA no Chrome. (RN-19, RN-03)
- **CA-26** QUANDO o grupo está no formato "rolar" com um único filtro, ou com opções vazias ENTÃO o sistema DEVE mostrar o filtro sem rolagem (ou nada, quando vazio) e não gerar erro. (RN-18, RN-01)
- **CA-27** QUANDO o grupo é desenhado no servidor, em cada modo e cada formato ENTÃO o sistema DEVE produzir o conteúdo esperado sem acessar a janela do navegador. (RN-10)
- **CA-28** QUANDO o grupo é combinado em qualquer modo com qualquer formato ENTÃO cada combinação DEVE funcionar como descrito nas seções acima. (RN-21)

Tela

- **CA-29** QUANDO o grupo no formato "rolar" é visto num celular (a partir de 360 pixels de largura) ENTÃO a barra DEVE rolar com o dedo, os botões DEVEM manter a altura mínima de toque, e a página NÃO DEVE ganhar rolagem lateral. Conferido pelo QA. (RN-06, RN-18)
- **CA-30** QUANDO o grupo no formato padrão é visto em tela de computador e em celular ENTÃO ele DEVE aparecer igual a antes desta mudança. Conferido pelo QA e pela designer. (RN-01)

Catálogo e wiki

- **CA-31** QUANDO alguém abre o catálogo ENTÃO DEVE encontrar a amostra atual do grupo de filtros (vários, quebrando linha) como está, e amostras novas que funcionam de verdade do modo único (com e sem "permitir nenhum") e do formato que rola, cada uma sem diferença entre o desenho do servidor e o do navegador. (RN-22)
- **CA-32** QUANDO alguém lê a página do grupo de filtros na wiki ENTÃO DEVE encontrar os dois modos, a regra do clique no ativo, o formato que rola com o comportamento do foco, um exemplo de cada, e não DEVE encontrar mais o texto que diz que o grupo nunca rola nem a orientação de usar outro componente para escolha única sem a ressalva nova. (RN-23)

Histórico de mudanças

- **CA-33** QUANDO alguém lê o histórico de mudanças do pacote ENTÃO DEVE encontrar, na seção "Não publicado", uma linha só dizendo que o grupo de filtros ganhou o modo de escolha única e a barra que rola com o botão focado sempre à vista, e as versões já publicadas DEVEM continuar como estão. (RN-24)

## Critérios de sucesso

- O portfólio consegue trocar o filtro próprio pelo do kit, com um valor por grupo e a barra que rola, sem mudança visível para a pessoa.
- Nenhum teste existente do grupo de filtros foi alterado, e todos passam.
- Cada comportamento novo tem teste escrito antes e visto falhando pelo motivo certo.
- Checagem de tipos, suíte completa, build e geração do catálogo passam no fim de cada fase, as mesmas checagens que o CI roda.
- QA confere no Chrome a navegação por Tab no formato que rola, com e sem movimento reduzido, em computador e celular; a designer aprova a aparência do formato que rola.

## Fora do escopo

- Navegação por setas dentro do grupo (foco que anda entre os botões com as setas): não foi pedida; o teclado continua com Tab, Enter e Espaço.
- Trocar o papel do grupo para o de opções exclusivas (botões de rádio) no modo único: a proposta é manter os botões que dizem se estão ativos (RN-16).
- Botões ou sombras de "ver mais" nas pontas da barra que rola: não foram pedidos.
- Rolar a barra até o filtro ativo quando a página abre: não foi pedido; só o foco traz o botão para a parte visível.
- Desligar filtros individualmente, contador de ativos e outros componentes do kit.
- Enviar a wiki: o envio é feito depois da mescla, por outra pessoa.
- Uma barra com vários grupos de filtros que rola como um todo, como a do portfólio: não foi pedida; o kit entrega a rolagem dentro de um grupo.

## Desenho

### Peças e contratos

| Peça | Papel | Contrato |
| --- | --- | --- |
| Componente | `src/components/FilterGroup.tsx`, `export default`, sem estado interno | Propriedades na seção abaixo. Testes em `src/components/test/FilterGroup.test.tsx` e `FilterGroup.server.test.ts` |
| Estilos | Bloco `uk-filter-group` de `src/styles/components.css` | Classe modificadora `uk-filter-group--scroll` no contêiner, só no formato que rola. A regra base `.uk-filter-group` não muda. Testes em `src/styles/test/filterGroup.test.ts` e `effectiveStyle.test.ts` |
| Amostras do catálogo | `src/catalog/formSamples.tsx` | Amostra atual `filter-group` sem mudança. Amostras novas com estado próprio e valor inicial fixo, nomes acrescentados à lista `sampleNames` de `src/catalog/test/formSamples.test.tsx` |
| Wiki | `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-FilterGroup.md` | Commit local só desse arquivo, sem envio |

### Contrato das propriedades (PROPOSTA de D-01 a D-04, adotada como base)

Comuns: `label: string`, `options: readonly Option<Value>[]` e `layout?: "wrap" | "scroll"` (padrão `"wrap"`).

Por modo, tipo discriminado por `selection`, no molde do `RadioChipGroup`:

| Variante | `selection` | `allowNone` | `value` | `onChange` |
| --- | --- | --- | --- | --- |
| Vários (hoje) | ausente ou `"multiple"` | não aceito | `readonly Value[]` | `(next: Value[]) => void` |
| Único | `"single"` | ausente ou `false` | `Value \| undefined` (ver D-02) | `(next: Value) => void` |
| Único, permitir nenhum | `"single"` | `true` | `Value \| undefined` | `(next: Value \| undefined) => void` |

- `selection` é obrigatório nas variantes de modo único, para o teste de tipos atual ("recusa nome, opções, valor ou ação faltando") continuar passando sem alteração contra a união.
- Nenhuma conversão de tipo (`as`) no componente nem nos testes; o estreitamento é feito pelo discriminante.
- Quem usa `useState<string>` passa o `set` direto em `onChange` no modo único sem `allowNone`; com `allowNone`, `useState<string | undefined>`.

### Decisões técnicas

- **DT-01 Modo único:** ativo é `option.value === value`. Clique no inativo chama `onChange(option.value)`. Clique no ativo: com `allowNone`, `onChange(undefined)`; sem, nenhuma chamada (D-03). Valor fora das opções não marca nenhum botão (sai naturalmente da comparação).
- **DT-02 Rolagem do foco:** só com `layout="scroll"`, no `onFocus` de cada botão, `event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })`. Sem `behavior`: o padrão do navegador é rolar sem animação, a menos que o CSS peça rolagem suave, e o bloco do grupo não pede (o estilo do formato que rola não declara `scroll-behavior`). Por isso o comportamento é o mesmo com movimento reduzido. Chamado só dentro do evento, então o componente continua sem acessar a janela ao carregar (RN-10). Vale para qualquer foco (D-05), como o portfólio faz hoje; se a designer pedir que só o foco por teclado role, ver o risco R-02.
- **DT-03 Estilo do formato que rola (PROPOSTA de D-06 e D-07, adotada como base):** `.uk-filter-group--scroll` com `flex-wrap: nowrap` e `overflow-x: auto`; os botões dentro dele sem encolher e com o rótulo em uma linha. Sem `scroll-behavior`. O contorno de foco não pode ser cortado pela borda da área de rolagem: a barra ganha folga interna igual à espessura do contorno mais o afastamento do foco, com os tokens que o foco já usa (`border-width-active` e `focus-offset`), e a barra de rolagem fica a padrão do navegador, sem esconder (D-06). Nada muda na regra base `.uk-filter-group`, que tem teste dizendo que ela não declara `overflow`.
- **DT-04 Teclado nos testes:** o projeto não tem biblioteca de simulação de teclado. Os testes provam que os botões são nativos, recebem foco e respondem ao clique (o navegador transforma Enter e Espaço em clique no botão nativo); a navegação real por Tab fica com o QA (D-06 da #15).
- **DT-05 Rolagem nos testes:** o jsdom não tem `scrollIntoView` e não rola. O teste define um dublê em `HTMLElement.prototype.scrollIntoView` (com `vi.fn()`, restaurado ao fim de cada teste), foca o botão e confere a chamada exata `{ block: "nearest", inline: "nearest" }`, sem `behavior`, chamada uma vez e no botão focado. Com `layout="wrap"` e sem `layout`, confere que não houve chamada. A rolagem real fica com o QA no Chrome.

### Nomes das classes

Novas: `uk-filter-group--scroll`. As existentes (`uk-filter-group`, `uk-filter-group__button`, `uk-filter-group__check`) não mudam.

### Riscos técnicos

- **R-01 Teste de tipos contra a união:** o teste "recusa nome, opções, valor ou ação faltando" usa `ComponentProps<typeof FilterGroup>` e `Omit`. Com a união, ele precisa continuar passando sem alteração. Se não passar, o dev para e avisa a orchestrator em vez de mexer no teste.
- **R-02 Foco por teclado ou por clique:** o jsdom não distingue foco por teclado de foco por clique, e o Safari não foca botão no clique. Se a designer pedir rolagem só no foco por teclado, a decisão técnica muda (conferir `:focus-visible` no evento) e o teste precisa de outra estratégia; a especificação é atualizada antes.
- **R-03 Contorno de foco cortado:** a área com rolagem corta o que passa da borda dela, inclusive o contorno de foco afastado do botão. A folga recomendada está em DT-03 (D-06); a designer pode ajustá-la e o QA confere no Chrome.
- **R-04 Amostras e hidratação:** amostras novas só com valores iniciais fixos, para o desenho do servidor e o do navegador baterem.

## Plano de execução

Preparação: a worktree ainda não tem as dependências; rode `npm ci` nela antes de T1. A checagem de tipos foi medida em 0,5 segundo no repositório principal (especificação da #15), então não é lenta e fica em todo gate de tarefa. O projeto não tem formatador nem linter configurados: formatação e lint ficam como "não se aplica". O CI roda checagem de tipos, build, testes de lógica, testes de componentes e geração do catálogo; o gate de fase usa as mesmas checagens.

Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

Um dev só (dev-frontend). T1 e T2 mexem no mesmo componente e no mesmo arquivo de teste, então T2 só começa depois do commit de T1. T3 mexe só no arquivo de estilos e nos testes de estilo, com o nome da classe fixado no Desenho, então é de fato independente de T1 e T2. T4 usa as propriedades e a classe novas e espera T2 e T3. T5 descreve o que foi entregue e espera T4. T6 (histórico de mudanças) mexe só no histórico, que nenhuma outra tarefa toca, e descreve o que o kit ganha, já fixado nesta especificação; por isso pode rodar ao mesmo tempo que T4. Cada tarefa vira um commit com teste e código juntos (`Feat :sparkles: [#55] ...`), com o teste escrito primeiro e visto falhando.

As tarefas seguem as recomendações das D-01 a D-07 sem esperar a resposta da designer (decisão da orchestrator, pela instrução do usuário de seguir o recomendado). Se a Rika divergir, a especificação é ajustada em commit novo e a tarefa afetada é refeita a partir dela.

- **Fase 1:** T1 [P] e T3 [P] (arquivos diferentes), depois T2 (depois do commit de T1).
  - Gate de fase: `npm run typecheck`, `npm run build`, `npm test` (testes de lógica e de componentes), `npm run catalog`.
- **Fase 2:** T4 [P] e T6 [P].
  - Gate de fase: o mesmo da Fase 1. Depois, validação da designer, conferência do QA no catálogo aberto no Chrome (CA-25, CA-29, CA-30) e revisão.
- **Fase 3 (wiki, só depois do aviso da orchestrator):** T5.
  - Gate de fase: releitura da página e `git show --stat HEAD` no clone da wiki.

## Tarefas

### T1 [P] Modo de escolha única no grupo de filtros

- **O quê:** acrescentar ao grupo de filtros o modo único, com a opção "permitir nenhum", no tipo discriminado do Desenho, mantendo o modo de vários como padrão.
- **Onde:** `src/components/FilterGroup.tsx`, `src/components/test/FilterGroup.test.tsx`, `src/components/test/FilterGroup.server.test.ts`.
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** o tipo discriminado por `allowNone` do `RadioChipGroup` como modelo, o `renderGroup` e o `runAxe` dos testes atuais, e o `renderOnServer`.
- **Atende:** RN-01 a RN-04, RN-09 a RN-17; CA-01 a CA-04, CA-07 a CA-20, CA-27 (modos).
- **Pronto quando:**
  - Testes novos cobrem: CA-02 (vários explícito igual ao padrão); CA-08, CA-09 (avisa um valor, nunca lista); CA-10 (clicar no ativo não chama a ação); CA-11, CA-12; CA-13 (só um `aria-pressed="true"` e ícone visível só nele pela classe); CA-14; CA-15 (valor fora das opções); CA-17 (botões nativos, focáveis, na ordem); CA-18 (opções vazias não renderizam nada); CA-19 (um único filtro, com e sem "permitir nenhum"); CA-20 (verificação de acessibilidade sem e com ativo); CA-16 por `expectTypeOf` (aceita e recusa as combinações da tabela).
  - Teste de servidor novo para o modo único com um ativo.
  - Nenhum teste existente do arquivo foi alterado; todos passam (CA-01). Se o teste de tipos atual falhar contra a união (R-01), o dev para e avisa a orchestrator.
  - Nenhuma conversão de tipo no componente nem nos testes.
  - Commit: `Feat :sparkles: [#55] Adiciona o modo de escolha única ao FilterGroup`.
- **Teste:** unitário (Vitest), de tipos e `node:test`. Deve falhar primeiro: "no modo único, clicar num filtro inativo avisa só o valor dele".
- **Gate:** `npm run typecheck`, `npx vitest run src/components/test/FilterGroup.test.tsx`, `node --test src/components/test/FilterGroup.server.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** pendente.

### T2 Trazer o botão focado para a parte visível no formato que rola

- **O quê:** acrescentar a propriedade de formato (`layout`, padrão `"wrap"`), aplicar a classe `uk-filter-group--scroll` no formato que rola e, só nele, trazer o botão focado para a parte visível.
- **Onde:** `src/components/FilterGroup.tsx`, `src/components/test/FilterGroup.test.tsx`, `src/components/test/FilterGroup.server.test.ts`.
- **Dev:** dev-frontend.
- **Depende de:** T1 (mesmos arquivos; começa só depois do commit de T1).
- **Reaproveita:** os testes e o `renderGroup` de T1; a técnica de DT-05.
- **Atende:** RN-01, RN-10, RN-18 a RN-21; CA-01, CA-22, CA-23 (pela chamada sem animação), CA-24, CA-26, CA-27 (formatos), CA-28.
- **Pronto quando:**
  - Testes novos cobrem: com `layout="scroll"`, o contêiner tem `uk-filter-group` e `uk-filter-group--scroll`; sem `layout` e com `"wrap"`, só `uk-filter-group` (CA-01); com `"scroll"`, focar um botão chama `scrollIntoView` uma vez, no botão focado, com exatamente `{ block: "nearest", inline: "nearest" }` (CA-22, CA-23); sem `layout` e com `"wrap"`, focar não chama (CA-24); um único filtro e opções vazias com `"scroll"` (CA-26); modo único com `"scroll"` e modo de vários com `"scroll"` (CA-28).
  - Teste de servidor novo com `layout="scroll"`, mostrando a classe modificadora e sem acessar a janela (CA-27).
  - O dublê de `scrollIntoView` é restaurado ao fim de cada teste.
  - Nenhum teste existente foi alterado.
  - Commit: `Feat :sparkles: [#55] Traz o filtro focado para a parte visível na barra que rola`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "no formato que rola, focar um filtro o traz para a parte visível".
- **Gate:** `npm run typecheck`, `npx vitest run src/components/test/FilterGroup.test.tsx`, `node --test src/components/test/FilterGroup.server.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** pendente.

### T3 [P] Estilo do formato que rola

- **O quê:** acrescentar ao bloco do grupo de filtros a regra da classe `uk-filter-group--scroll` (uma linha, rolagem horizontal, botões sem encolher, contorno de foco sem corte), sem mexer na regra base.
- **Onde:** `src/styles/components.css` (bloco `uk-filter-group`), `src/styles/test/filterGroup.test.ts`, `src/styles/test/effectiveStyle.test.ts`.
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** `findRules`, `removeMediaBlocks`, `extractMediaBlocks` e `effectiveValue` dos testes de estilo atuais.
- **Atende:** RN-04 a RN-08, RN-18; CA-01, CA-05, CA-06, CA-21, CA-29, CA-30.
- **Pronto quando:**
  - Testes novos cobrem: `.uk-filter-group--scroll` declara `flex-wrap: nowrap` e `overflow-x: auto` e não declara `scroll-behavior`; os botões dentro dele não encolhem e o rótulo não quebra; a folga interna para o contorno de foco com `border-width-active` e `focus-offset` (DT-03); a regra efetiva de passagem do ponteiro sobre o ativo continua com o destaque do ativo também dentro de `uk-filter-group--scroll` (CA-05).
  - A regra base `.uk-filter-group` não muda; os testes atuais de estilo e de regra efetiva passam sem alteração (CA-01).
  - Nenhuma regra nova de transição, de cores forçadas ou de movimento reduzido é necessária; se for, a designer confirma antes.
  - Commit: `Feat :sparkles: [#55] Adiciona o estilo da barra de filtros que rola`.
- **Teste:** `node:test`. Deve falhar primeiro: "no formato que rola os filtros ficam em uma linha com rolagem lateral".
- **Gate:** `npm run typecheck`, `node --test src/styles/test/filterGroup.test.ts src/styles/test/effectiveStyle.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T4 [P] Amostras do catálogo para o modo único e o formato que rola

- **O quê:** acrescentar ao catálogo amostras com estado próprio do modo único (com e sem "permitir nenhum") e do formato que rola, mantendo a amostra atual como está.
- **Onde:** `src/catalog/formSamples.tsx`, `src/catalog/test/formSamples.test.tsx`.
- **Dev:** dev-frontend.
- **Depende de:** T2 e T3.
- **Reaproveita:** o molde das amostras `FilterGroupExample` e `OptionalRadioChipGroupExample`, a lista `areaOptions` e a função `hydrateSample` do teste. Para o formato que rola, opções suficientes para passar da largura de um celular.
- **Atende:** RN-22; CA-29, CA-30, CA-31.
- **Pronto quando:**
  - Valores iniciais (U-01): a amostra do modo único sem "permitir nenhum" começa com um filtro ativo, de valor fixo; a amostra com "permitir nenhum" começa sem nenhum ativo. Testes conferem esse estado inicial.
  - Os nomes das amostras novas são acrescentados à lista `sampleNames` (só acréscimo) e cada uma hidrata sem aviso de diferença.
  - Testes novos: no modo único, clicar em outro filtro troca o ativo e só um fica ativo; sem "permitir nenhum", clicar no ativo o mantém; com "permitir nenhum", clicar no ativo deixa o grupo sem ativo; a amostra que rola tem a classe `uk-filter-group--scroll`.
  - A amostra `filter-group` e o teste dela não mudam.
  - Os títulos e legendas das amostras dizem o que testar, sem texto vindo do kit.
  - Commit: `Feat :sparkles: [#55] Mostra no catálogo o filtro de escolha única e a barra que rola`.
- **Teste:** integração (Vitest, hidratação no jsdom). Deve falhar primeiro: "a amostra do filtro de escolha única existe e hidrata".
- **Gate:** `npm run typecheck`, `npx vitest run src/catalog/test/formSamples.test.tsx`, `npm run catalog`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T5 Página do grupo de filtros na wiki

- **O quê:** atualizar a página do grupo de filtros na wiki com os dois modos, a regra do clique no ativo, o formato que rola e o comportamento do foco.
- **Onde:** `/home/felipe/pessoal/ui-kit.wiki-clone/Componente-FilterGroup.md` (só esse arquivo).
- **Dev:** dev-frontend.
- **Depende de:** T4 e o aviso da orchestrator (a wiki descreve o que foi entregue e aprovado).
- **Reaproveita:** as seções existentes da página.
- **Atende:** RN-23; CA-32.
- **Pronto quando:**
  - A frase de abertura deixa de dizer só "vários ativos ao mesmo tempo".
  - "Quando não usar" deixa de mandar usar o grupo de chips exclusivos para escolha única sem ressalva: diz quando preferir o filtro no modo único e quando o grupo de chips exclusivos.
  - "Propriedades" ganha a seleção, o "permitir nenhum" e o formato, com o tipo de `value` e de `onChange` em cada modo.
  - "Aparência" deixa de dizer "sem rolagem lateral" sem ressalva e descreve o formato que rola e a classe `uk-filter-group--scroll`.
  - "Acessibilidade" diz que no modo único só um botão é anunciado como ativo e que, no formato que rola, o botão focado é trazido para a parte visível, também com movimento reduzido.
  - "Exemplo" ganha um exemplo do modo único com o formato que rola, começando com um filtro ativo de valor fixo, e um exemplo com "permitir nenhum" começando sem nenhum ativo (U-01).
  - Antes de editar, `git pull --rebase` e `git diff HEAD -- Componente-FilterGroup.md` no clone. Commit local só do arquivo, `git commit -m "Docs :bulb: [#55] ..." -- Componente-FilterGroup.md`, sem envio.
  - `git show --stat HEAD` no clone mostra só `Componente-FilterGroup.md`.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura da página conferindo cada item acima e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico.
- **Status:** pendente.

### T6 [P] Linha do histórico de mudanças

- **O quê:** acrescentar uma linha só à seção "Não publicado" do histórico de mudanças, dizendo que o grupo de filtros ganhou o modo de escolha única e a barra que rola com o botão focado sempre à vista.
- **Onde:** `CHANGELOG.md` na raiz.
- **Dev:** dev-frontend.
- **Depende de:** T2 e T3 (a linha descreve o que foi entregue).
- **Reaproveita:** o formato das linhas da versão 1.1.0-rc.1.
- **Atende:** RN-24; CA-33.
- **Pronto quando:**
  - Se a seção `## Não publicado` ainda não existe nesta branch (a #59 a cria), ela é criada acima da versão `1.1.0-rc.1`, com esse título exato, para a mescla com a #59 e as outras issues da rc.2 ser só de soma de linhas.
  - Uma linha só, em linguagem simples, sem caminho de arquivo nem código.
  - A seção da versão 1.1.0-rc.1 não muda, e o teste de documentação do pacote, que confere o título da versão atual, passa sem alteração.
  - Commit: `Docs :bulb: [#55] Registra no histórico o filtro de escolha única e a barra que rola`.
- **Teste:** nenhum novo (só documentação); o teste existente da documentação do pacote cobre o histórico.
- **Gate:** `npm run typecheck` e `node --test scripts/test/packageDocs.test.ts`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

## Dúvidas

Para a designer (Rika), sobre as propostas

Sem resposta da Rika até a aprovação, cada uma segue a recomendação abaixo, que é a base da implementação (decisão da orchestrator, pela instrução do usuário de seguir o recomendado). Continuam abertas para a Rika: se ela divergir, a especificação é ajustada em commit novo.

- **D-01** Confirma a propriedade de seleção com "vários" (padrão) e "único", e o tipo discriminado do Desenho, sem conversões de tipo? (RN-12, RN-15) Recomendação seguida: sim.
- **D-02** No modo único sem "permitir nenhum", o grupo pode começar sem nenhum ativo (o valor pode faltar), mesmo que depois do primeiro clique nunca volte a ficar sem? A proposta é que pode, porque a pessoa ainda não escolheu nada; o grupo de chips exclusivos, ao contrário, exige um valor nesse caso. (RN-15) Recomendação seguida: pode começar sem ativo.
- **D-03** No modo único sem "permitir nenhum", clicar no filtro ativo mantém o filtro ativo (RN-14). Nesse clique, o grupo não avisa quem usa (proposta, como o grupo de chips exclusivos) ou avisa de novo o mesmo valor? (CA-10) Recomendação seguida: não avisa.
- **D-04** Confirma manter os botões que dizem se estão ativos no modo único, com só um anunciado como ativo, em vez de trocar para o papel de opções exclusivas? (RN-16) Recomendação seguida: sim.
- **D-05** A rolagem até o botão vale para qualquer foco (proposta: mais simples, e o botão clicado já está quase todo à vista) ou só para o foco pelo teclado? Se for só pelo teclado, o desenho e o teste mudam (R-02). (RN-19) Recomendação seguida: qualquer foco.
- **D-06** No formato que rola: que folga a barra deixa para o contorno de foco não ser cortado pela borda da área de rolagem, e a barra de rolagem fica visível, discreta ou escondida? (DT-03, R-03) Recomendação seguida: folga igual à espessura do contorno mais o afastamento do foco, e a barra de rolagem padrão do navegador, sem esconder.
- **D-07** Confirma a propriedade de formato com "quebrar linha" (padrão) e "rolar", e que o formato que rola não tem sombras nem botões nas pontas? (RN-18) Recomendação seguida: sim, sem sombras nem botões.

Para o product-owner

- Nenhuma além das propostas acima, que a designer confirma.

Só o usuário responde

- Nenhuma.

Decididas

- **U-01** (decidida pela instrução do usuário de seguir o recomendado) A amostra do modo único sem "permitir nenhum" começa com um filtro ativo, de valor inicial fixo; a amostra com "permitir nenhum" começa sem nenhum ativo. O exemplo da wiki segue o mesmo. Isso vale para o catálogo e a wiki e não decide a D-02, que continua com a designer.
  - Confirmada pelo que o portfólio faz hoje (lido pela orchestrator no filtro e na barra de filtros dos projetos do portfólio): o filtro de tipo tem uma opção "todos", começa com um valor ativo e mantém o valor ao clicar de novo no ativo, o que equivale ao modo único sem "permitir nenhum"; o filtro de categoria começa sem valor e desativa ao clicar no ativo, o que equivale ao modo único com "permitir nenhum".
  - O portfólio traz o botão para a parte visível em todo foco, rolando o mínimo necessário e sem animação, coerente com a D-05 e o DT-02. Lá quem rola é a barra que contém os dois grupos, e não cada grupo; trazer o botão para a parte visível rola também a área que o contém, então o portfólio continua funcionando com o grupo no formato padrão dentro da própria barra.
