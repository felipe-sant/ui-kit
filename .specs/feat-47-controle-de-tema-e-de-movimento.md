# Controle de tema e controle de movimento

> Status: em-revisao
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/47-controle-de-tema-e-de-movimento
> Criada em: 2026-12-17

Issue: #47

## Objetivo

Levar ao kit os dois controles que o portfólio ainda mantém por conta própria:

1. **Controle de tema**: deixa a pessoa escolher entre claro, escuro e o tema do sistema, numa escolha única entre três opções.
2. **Controle de movimento**: um botão de dois estados que liga e desliga o movimento reduzido.

Os dois mudam os atributos de tema e de movimento na raiz da página, seguindo o contrato que o kit já tem. O kit não guarda a escolha: quem usa o kit informa o valor atual e é avisado quando a pessoa muda, e guarda onde quiser. Sem eles, o portfólio não consegue apagar a cópia local, e cada projeto reimplementaria o contrato do seu jeito.

Cada controle nasce com teste escrito antes, passa na verificação automática de acessibilidade, funciona só com o teclado, carrega e desenha no servidor sem diferença na primeira renderização do navegador, aparece no catálogo com interação de verdade e ganha página na wiki.

## Regras

Gerais (valem para os dois):

- RN-01: Nenhum controle traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela (nome do grupo de tema, nome de cada uma das três opções, nome do botão de movimento) chega por propriedade, e a falta de qualquer um deles é recusada pela checagem de tipos. (usuário; issue #47)
- RN-02: O kit não grava nem lê a escolha em armazenamento nenhum. Quem usa o kit passa o valor atual por propriedade e recebe um aviso com o novo valor quando a pessoa muda. Não há ajuda de persistência embutida, nem desligada. (usuário)
- RN-03: O contrato da raiz da página é o que o kit já tem: escolher claro põe o tema claro na raiz, escolher escuro põe o tema escuro, escolher sistema tira o atributo de tema (e vale a preferência do sistema); escolher movimento reduzido põe o movimento reduzido na raiz, e escolher normal tira o atributo de movimento (e vale a preferência do sistema). (usuário; issue #47; ver D-01 sobre o caso do sistema que pede movimento reduzido)
- RN-04: Os dois controles mostram o estado atual certo, inclusive quando o valor vem do sistema e a pessoa ainda não escolheu nada, e acompanham a mudança de preferência do sistema enquanto a página está aberta. (issue #47)
- RN-05: Ao carregar, o controle não briga com o pequeno script que a página de quem usa o kit roda antes de pintar: o que o script já aplicou na raiz não é desfeito nem refeito pelo controle. (issue #47; forma: proposta desta especificação, D-02)
- RN-06: Importar o kit não acessa a janela nem o documento do navegador, os dois controles são desenhados no servidor sem erro, e a primeira renderização no navegador é igual à do servidor, sem aviso de diferença. (usuário; issue #47)
- RN-07: Os dois controles existem em dois formatos, só ícone e ícone com texto, com a mesma regra de funcionamento. No formato só ícone, os nomes continuam chegando por propriedade e viram o nome lido pelo leitor de tela. (issue #47; forma do controle de tema só ícone: proposta, D-05 com a Helena)
- RN-08: Os dois funcionam só com o teclado: dá para chegar com Tab, ativar com Enter e Espaço e ver o foco, nos dois temas e no modo de alto contraste. (issue #47)
- RN-09: Para o leitor de tela, o nome diz o que o controle faz e o estado é anunciado (opção selecionada no tema, pressionado no movimento), sem depender só de cor ou de ícone. (issue #47)
- RN-10: Cada controle passa na verificação automática de acessibilidade do kit no uso correto, nos dois formatos. (usuário)
- RN-11: Todo alvo que se toca tem pelo menos o alvo mínimo de toque do kit, o mesmo já usado no botão e no botão de ícone. (usuário)
- RN-12: O visual (cores, espaços, cantos, indicação do selecionado e do pressionado, aparência no celular e no alto contraste) é orientado pela designer, Helena, e escrito pelo dev seguindo essa orientação. Usa só tokens que já existem, por variável, classes com o prefixo `uk-`, nenhum valor solto que já tenha token e nenhuma cor nova. As transições usam a duração curta do kit e somem com movimento reduzido. A Helena revisa a aparência no catálogo antes do merge. (usuário; orientação: Helena, D-05 e D-06)
- RN-13: Cada controle aparece no catálogo com interação de verdade, seguindo o formato de amostra que o catálogo já usa. (usuário)
- RN-14: Cada controle tem página na wiki, no mesmo roteiro das páginas existentes, com exemplo de uso e exemplo de persistência fora do kit, e entra nas listas da wiki. A wiki documenta também, como exemplo, o pequeno script que aplica o tema e o movimento antes de pintar; esse script não faz parte do kit. A wiki deixa de dizer que a decisão sobre quem controla a troca está aberta. (usuário; issue #47)
- RN-15: Os componentes existentes continuam iguais, na aparência e no comportamento. (usuário)
- RN-16: O efeito de transição animada ao trocar de tema, que o portfólio tem, não entra no kit. (usuário)

Controle de tema:

- RN-20: O controle de tema é uma escolha única entre três opções: claro, escuro e sistema. Exatamente uma está selecionada, a que corresponde ao valor recebido. (usuário)
- RN-21: O grupo das três opções segue o padrão de grupo de opções de escolha única (rádio): o grupo é uma única parada do Tab, as setas andam entre as opções e já escolhem a opção para onde foram, com volta nas pontas, e Enter e Espaço escolhem a opção com foco. (usuário pediu setas e a definição do padrão; escolha do padrão: proposta desta especificação, justificada no Desenho)
- RN-22: Quando a opção sistema está selecionada e a preferência do sistema muda, a opção sistema continua selecionada e o controle não escreve nada na raiz: quem passa a valer é a preferência do sistema. (issue #47; forma: proposta desta especificação, D-04)

Controle de movimento:

- RN-30: O controle de movimento é um botão de dois estados, anunciado como pressionado quando o movimento está reduzido e como não pressionado quando não está. (usuário)
- RN-31: O botão mostra pressionado quando a pessoa escolheu movimento reduzido e também quando ela não escolheu nada e o sistema pede movimento reduzido. Quando a preferência do sistema muda, o estado mostrado acompanha. (issue #47)
- RN-32: O que o botão faz quando o sistema pede movimento reduzido e a pessoa quer movimento normal depende da decisão D-01. (dúvida do usuário)

## Critérios de aceite

Gerais:

- CA-01: QUANDO quem usa o kit tenta usar um dos controles sem um texto obrigatório (sem o nome do grupo de tema, sem o nome de qualquer uma das três opções, sem o nome do botão de movimento), sem o valor atual ou sem a ação de mudança ENTÃO o projeto dele DEVE dar erro na checagem de tipos, nos dois formatos. (RN-01, RN-02, RN-07)
- CA-02: QUANDO quem usa o kit passa um valor fora dos previstos (por exemplo, um tema "azul") ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-03, RN-20)
- CA-03: QUANDO um dos controles é mostrado, em qualquer formato ENTÃO o sistema NÃO DEVE mostrar nem anunciar nenhum texto escrito pelo kit; só o que quem usa passou. (RN-01)
- CA-04: QUANDO a pessoa muda a escolha ENTÃO o sistema DEVE avisar quem usa o kit com o novo valor, uma vez, e NÃO DEVE gravar nada em armazenamento do navegador nem ler de lá, em momento nenhum. (RN-02)
- CA-05: QUANDO o kit é importado num ambiente sem janela de navegador (servidor) ENTÃO a importação DEVE funcionar sem erro, e cada controle, em cada formato e com cada valor, DEVE ser desenhado sem erro e com o estado do valor recebido. (RN-06)
- CA-06: QUANDO a página desenhada no servidor é ativada no navegador, inclusive com o sistema preferindo tema escuro ou movimento reduzido ENTÃO o sistema NÃO DEVE dar aviso de diferença entre servidor e navegador; o estado que depende do sistema DEVE aparecer logo depois da ativação. (RN-04, RN-06)
- CA-07: QUANDO a página já tem o tema ou o movimento aplicado na raiz antes de o controle aparecer (pelo script da página) ENTÃO o controle, ao aparecer, NÃO DEVE mudar nem tirar o atributo da raiz, mesmo que o valor recebido seja diferente do aplicado; ele só escreve na raiz quando a pessoa escolhe ou quando o valor recebido muda depois de ele aparecer. (RN-05; D-02)
- CA-08: QUANDO o controle sai da tela ENTÃO a escolha aplicada na raiz DEVE continuar como estava, e nenhuma escuta da preferência do sistema DEVE continuar ativa. (RN-04; proposta desta especificação)
- CA-09: QUANDO o navegador não oferece a consulta de preferência do sistema ENTÃO o controle DEVE funcionar sem erro, considerando que o sistema prefere tema claro e movimento normal. (RN-04, RN-06; proposta desta especificação)
- CA-10: QUANDO cada controle é usado do jeito certo, em cada formato e em cada estado ENTÃO a verificação automática de acessibilidade NÃO DEVE acusar violação. (RN-10)
- CA-11: QUANDO a pessoa navega só pelo teclado, nos dois temas e no modo de alto contraste ENTÃO o foco DEVE aparecer visível em cada opção e no botão, e o estado selecionado ou pressionado DEVE ser visível sem depender só de cor, inclusive no alto contraste. (RN-08, RN-09, RN-12)
- CA-12: QUANDO os controles são mostrados num celular (tela estreita, toque) ENTÃO cada opção do tema e o botão de movimento DEVEM ter pelo menos o alvo mínimo de toque do kit (2,75rem) de altura, e também de largura no formato só ícone, e o controle DEVE caber na largura da tela sem rolagem lateral (conferido no catálogo a 360 pixels). (RN-11, RN-12)
- CA-13: QUANDO o catálogo é aberto num computador ENTÃO o que já existia (tokens, ícones, componentes e a troca de tema do catálogo, salvo o que a decisão D-03 mudar) DEVE aparecer e funcionar como antes. (RN-15)
- CA-14: QUANDO as opções e o botão mudam de aparência (foco, passar o mouse, selecionar) ENTÃO a transição DEVE usar a duração curta do kit e NÃO DEVE haver animação com movimento reduzido. (RN-12)
- CA-15: QUANDO a suíte completa roda depois da entrega ENTÃO os testes dos componentes existentes DEVEM passar sem alteração, salvo o que a decisão D-07 (ícone novo) exigir, com a justificativa registrada. (RN-15)

Controle de tema:

- CA-20: QUANDO o controle de tema aparece ENTÃO o leitor de tela DEVE anunciar um grupo de opções de escolha única com o nome passado, e três opções com os nomes passados, com exatamente uma marcada como selecionada: a do valor recebido. (RN-09, RN-20)
- CA-21: QUANDO a pessoa escolhe claro ENTÃO a raiz da página DEVE ficar com o tema claro aplicado; escuro, com o tema escuro; sistema, sem atributo de tema. Em cada caso, quem usa o kit DEVE ser avisado com o valor escolhido. (RN-03)
- CA-22: QUANDO a pessoa escolhe a opção que já está selecionada ENTÃO o sistema NÃO DEVE avisar de novo nem mexer na raiz. (RN-02; proposta desta especificação)
- CA-23: QUANDO a pessoa chega ao grupo com Tab ENTÃO o foco DEVE ir para a opção selecionada; QUANDO aperta Tab de novo ENTÃO o foco DEVE sair do grupo (as outras opções não são paradas do Tab). (RN-21)
- CA-24: QUANDO o foco está numa opção e a pessoa aperta seta para a direita ou para baixo ENTÃO o foco DEVE ir para a opção seguinte e ela DEVE ser escolhida (aplicada na raiz e avisada); seta para a esquerda ou para cima, para a anterior; da última, a seguinte é a primeira, e da primeira, a anterior é a última. (RN-21)
- CA-25: QUANDO o foco está numa opção e a pessoa aperta Home ou End ENTÃO o foco DEVE ir para a primeira ou a última opção e escolhê-la. (RN-21; proposta desta especificação, pelo padrão de rádio)
- CA-26: QUANDO a pessoa clica numa opção ou aperta Enter ou Espaço com o foco nela ENTÃO essa opção DEVE ser escolhida. (RN-08, RN-21)
- CA-27: QUANDO a opção sistema está selecionada e a preferência do sistema muda de claro para escuro, ou o contrário ENTÃO a opção sistema DEVE continuar selecionada e a raiz DEVE continuar sem atributo de tema. (RN-04, RN-22)
- CA-28: QUANDO quem usa o kit muda o valor depois de o controle aparecer (por exemplo, a escolha mudou em outra aba) ENTÃO a opção selecionada DEVE acompanhar e a raiz DEVE receber o atributo correspondente. (RN-03, RN-05; D-02)
- CA-29: QUANDO o controle de tema aparece no formato com texto ENTÃO cada opção DEVE mostrar o ícone e o nome passado; QUANDO aparece no formato só ícone ENTÃO cada opção DEVE mostrar só o ícone, com o nome passado como nome para o leitor de tela. (RN-07; forma do formato só ícone: D-05)

Controle de movimento:

- CA-30: QUANDO o controle de movimento aparece ENTÃO o leitor de tela DEVE anunciar um botão com o nome passado, pressionado ou não pressionado conforme o estado atual. O nome NÃO DEVE mudar com o estado. (RN-09, RN-30)
- CA-31: QUANDO a pessoa não escolheu nada e o sistema não pede movimento reduzido ENTÃO o botão DEVE aparecer não pressionado; QUANDO o sistema pede movimento reduzido ENTÃO DEVE aparecer pressionado. (RN-31)
- CA-32: QUANDO o botão aparece e a preferência do sistema muda ENTÃO o estado mostrado DEVE acompanhar, sem a pessoa fazer nada e sem escrever na raiz. (RN-04, RN-31)
- CA-33: QUANDO a pessoa aciona o botão não pressionado, por clique, Enter ou Espaço ENTÃO a raiz DEVE ficar com o movimento reduzido aplicado, o botão DEVE ficar pressionado e quem usa o kit DEVE ser avisado da escolha de movimento reduzido. (RN-03, RN-30)
- CA-34: QUANDO a pessoa aciona o botão pressionado e o sistema não pede movimento reduzido ENTÃO a raiz DEVE ficar sem atributo de movimento, o botão DEVE ficar não pressionado e quem usa o kit DEVE ser avisado da escolha de movimento normal. (RN-03, RN-30)
- CA-35: QUANDO a pessoa aciona o botão pressionado e o sistema pede movimento reduzido ENTÃO o sistema DEVE fazer o que a decisão D-01 definir. Recomendação: a raiz recebe o valor de movimento normal que vence a preferência do sistema, o botão fica não pressionado e quem usa o kit é avisado da escolha de movimento normal. (RN-32; D-01)
- CA-36: QUANDO o controle de movimento aparece no formato com texto ENTÃO DEVE mostrar o ícone de movimento e o nome passado; QUANDO aparece no formato só ícone ENTÃO DEVE mostrar só o ícone, com o nome passado como nome para o leitor de tela. (RN-07)

## Critérios de sucesso

- Os dois controles estão exportados pelo kit, com os tipos dos valores, e o portfólio consegue trocar os seus por eles, guardando a escolha do jeito que já guarda, sem perder comportamento descrito nos critérios.
- Cada controle tem testes escritos antes, vistos falhando, cobrindo caminho feliz, estado vindo do sistema, troca de preferência do sistema, teclado, acessibilidade, servidor e a ativação no navegador sem diferença.
- Os dois aparecem no catálogo com interação de verdade e na wiki (só no clone local, sem envio antes do merge), com o exemplo de persistência fora do kit e o exemplo do script que aplica o tema antes de pintar.
- Checagem de tipos, suíte completa, build e catálogo passam ao fim de cada fase, sem teste existente alterado (salvo D-07, com justificativa).

## Fora do escopo

- Ajuda de persistência dentro do kit, ligada ou desligada: a escolha é guardada por quem usa o kit (usuário).
- O efeito de transição animada ao trocar de tema do portfólio (usuário, RN-16).
- O script que aplica o tema antes de pintar como código do kit: ele entra só como exemplo na wiki (usuário).
- Atualizar a cor da barra do navegador (a etiqueta de cor do tema da página) e sincronizar a escolha entre abas pelo aviso de mudança do armazenamento, que o portfólio faz hoje: quem usa o kit faz isso na própria ação de mudança, e a wiki mostra como. (proposta desta especificação; confirmar com o usuário, D-08)
- Terceira variante de tema (contraste aumentado), citada no Roadmap: é outra decisão.
- Trocar o portfólio para usar os controles do kit: é trabalho do portfólio.
- Componentes das issues #15 e #16 (lote B) e a verificação geral de servidor da #18.
- Envio (push) da wiki: só depois do merge, com autorização do usuário.
- Mudanças nos componentes existentes.

## Desenho

### Como as partes se encaixam

- **Tipos dos valores**: o tema tem três valores (claro, escuro, sistema) e o movimento tem os valores da decisão D-01. Cada um nasce de uma lista tipada única, de onde sai o tipo, sem conversões de tipo (`as`, `!`, `as const` onde a lista tipada resolve). Os tipos são exportados pelo kit, como já acontece com o nome de ícone.
- **Aplicar na raiz**: duas funções pequenas e puras que recebem a raiz e o valor e põem ou tiram o atributo conforme o contrato. Só são chamadas dentro de ações da pessoa e de efeitos, nunca na importação nem durante o desenho.
- **Preferência do sistema**: um leitor interno que usa a leitura de estado externo do React com um retrato fixo para o servidor (sistema claro e sem movimento reduzido). A consulta de preferência do navegador só é criada dentro da inscrição, nunca na importação, e é desfeita ao sair da tela. Sem a consulta no navegador, vale o retrato do servidor (CA-09). Na ativação, o React usa o retrato do servidor e troca pelo real logo depois, sem aviso de diferença (CA-06). É o mesmo modelo dos ganchos do portfólio, sem a parte de armazenamento.
- **Valor controlado por quem usa o kit**: os controles não guardam a escolha em estado próprio; mostram o valor recebido (e, no movimento, a preferência do sistema quando ela vale). Ao escolher, o controle aplica na raiz e então avisa. Quando o valor recebido muda depois de o controle aparecer, o controle aplica na raiz o novo valor. Ao aparecer, o controle não escreve nada (D-02).
- **Por que rádio e não botões pressionados no tema (RN-21)**: as três opções são mutuamente exclusivas, e é isso que o padrão de rádio anuncia ("opção 2 de 3, selecionada"); botões pressionados anunciam estados independentes e deixam a pessoa ouvir três "não pressionado" ao trocar. O rádio é uma única parada do Tab, as setas são o caminho esperado para trocar, e a escolha que segue o foco é barata e reversível para o tema. Os botões do cabeçalho do catálogo usam pressionado, mas sem setas, e não servem de modelo para o pedido de setas. A forma técnica proposta é o grupo com papel de grupo de rádio e cada opção um botão com papel de rádio e marcação de selecionado, com o índice de Tab só na selecionada, e as setas, Home, End, Enter e Espaço tratados pelo kit. Rádio nativo foi descartado: o Enter não escolhe no rádio nativo (a issue pede Enter e Espaço) e as setas do rádio nativo não podem ser conferidas no ambiente de teste.
- **Formatos**: o formato só ícone reaproveita o botão de ícone do kit (alvo de toque e transições já testados); o formato com texto reaproveita o botão do kit com ícone. A forma final do grupo de três opções no formato só ícone é da Helena (D-05).
- **Ícones**: claro usa `sun`, escuro usa `moon` e movimento usa `motion`, que já existem. Para sistema não há ícone adequado no kit (D-07); a proposta é reaproveitar `settings`, sem mexer no contrato de ícones.
- **Visual**: classes `uk-theme-toggle...` e `uk-motion-toggle...` (nomes finais na implementação) no CSS único do kit, só com tokens existentes.

### Contratos (proposta, nomes finais na implementação)

Controle de tema (`ThemeToggle`, nome da lista "Componentes que faltam" da wiki e do portfólio):

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `value` | sim | Escolha atual: `"light"`, `"dark"` ou `"system"` |
| `onChange` | sim | Chamada com a nova escolha, depois de aplicada na raiz |
| `label` | sim | Nome do grupo para o leitor de tela |
| `lightLabel` | sim | Nome da opção clara (texto visível no formato com texto) |
| `darkLabel` | sim | Nome da opção escura |
| `systemLabel` | sim | Nome da opção do sistema |
| `variant` | não | `"icon"` (padrão, como no portfólio) ou `"labeled"` |

Controle de movimento (`MotionToggle`):

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `value` | sim | Escolha atual. Recomendação (D-01): `"reduced"`, `"full"` ou `"system"` (sem escolha) |
| `onChange` | sim | Chamada com a nova escolha, depois de aplicada na raiz |
| `label` | sim | Nome do botão (texto visível no formato com texto); não muda com o estado |
| `variant` | não | `"icon"` (padrão) ou `"labeled"` |

Comportamento do botão de movimento, pela recomendação de D-01: pressionado quando o valor é reduzido, ou quando é sistema e o sistema pede movimento reduzido. Acionar quando não pressionado escolhe reduzido. Acionar quando pressionado escolhe sistema (tira o atributo) se o sistema não pede movimento reduzido, e escolhe normal que vence o sistema (o valor de movimento normal na raiz, que o kit já trata como "a página manda") se o sistema pede.

### Orientação visual (pendente com a Helena)

A Helena orienta antes de T5, e a orientação é registrada aqui pela especificação. Proposta de partida, a confirmar:

- Formato só ícone: o botão de ícone do kit, sem regra nova de tamanho (alvo `hit-min`, transição `dur-fast`, anel `focus-ring`).
- Formato com texto: o botão do kit na variante discreta, com o ícone no início.
- Selecionado e pressionado: indicação que não depende só de cor (por exemplo, borda com `border-width-active` ou fundo `bg-highlight` mais borda), com contraste de pelo menos 3:1 contra o fundo nos dois temas. A página "Pontos a revisar" já registra um indicador de pressionado do catálogo com 2,27:1; não repetir.
- Alto contraste: o selecionado e o pressionado usam cor do sistema, com teste de estilo no mesmo formato do teste de alto contraste existente.
- Grupo de três opções: lado a lado, com espaço entre as opções da escala de espaço; no celular cabe em 360 pixels.

### Verificação

- Testes de componente (Vitest com o ambiente de navegador simulado): a consulta de preferência do sistema não existe nesse ambiente; os testes usam um dublê dela, que é fronteira com o navegador, como o padrão de testes permite, colocado no apoio a testes do kit.
- Testes de servidor: um arquivo `*.server.test.ts` por controle, no mesmo formato dos que já existem, com o apoio de renderização no servidor do kit.
- Ativação sem diferença: desenhar no servidor e ativar no navegador com o dublê dizendo "sistema escuro" ou "movimento reduzido", conferindo que não há aviso de diferença, como o teste de ativação do catálogo já faz.

### Riscos de conflito com outras branches

- **#15 e #16, lote B** (outras worktrees): mexem nas exportações do kit, no CSS dos componentes, nas amostras do catálogo e na lista de componentes do teste de build. Aqui, esses arquivos são tocados só em tarefas pequenas (T4, T5, T6), acrescentando linhas no fim do bloco, sem reorganizar nem reformatar. A branch que ficar pronta por último atualiza com a `main` antes do PR, resolve somando as linhas e roda o gate de fase de novo.
- **#18, renderização no servidor** (em revisão): a verificação geral dela falha para componente exportado sem amostra de servidor. Quem mesclar por último acrescenta as amostras dos dois controles a ela.
- **#46, verificação automática**: se entrar antes, o gate de fase passa a ser o mesmo da verificação automática; conferir antes da Fase 3.
- **Wiki**: o clone já conta 20 componentes, incluindo o lote B da #16. A contagem soma a partir do que estiver no clone na hora do commit.

## Plano de execução

Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`). Cada tarefa de código é um commit atômico, com o teste escrito primeiro e visto falhando pelo motivo certo, sem comentários no código, sem conversões de tipo, `git add` e `git commit` só pelos caminhos exatos, e a mensagem terminando com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. Mensagens: `Feat :sparkles: [#47] ...` (teste e código juntos) ou `Test :test_tube: [#47] ...`; wiki: `Docs :bulb: [#47] ...`, commit local no clone, sem push.

O projeto não tem linter nem formatador; lint e formatação não se aplicam. A checagem de tipos é rápida e fica no gate de cada tarefa de código. T2 e T3 podem ir para dois devs na mesma worktree: cada um commita só os seus caminhos; se a suíte falhar por arquivo do outro ainda não commitado, isolar numa worktree própria, como manda o padrão de git.

- Fase 1 (contrato): T1, e T1b [P] só se D-07 decidir por ícone novo.
  - Gate de fase: `npx tsc`, `npm test` e `npm run build`.
- Fase 2 (paralelo, comportamento): T2 [P] e T3 [P].
  - Gate de fase: o mesmo.
- Fase 3 (sequencial, arquivos compartilhados e visual): T4 → T5 (T5 só começa com a orientação da Helena registrada no Desenho).
  - Gate de fase: o mesmo.
- Fase 4 (catálogo): T6 (depende de D-03).
  - Gate de fase: o mesmo, mais `npm run catalog` e abrir o catálogo gerado em tela de computador e de celular (360 pixels), usando os dois controles pelo mouse e pelo teclado, nos dois temas.
- Fase 5 (wiki): T7.
  - Gate de fase: releitura das páginas e `git show --stat HEAD` no clone.
- Fase 6: T8 (gate final, antes do reviewer).

## Tarefas

### T1 Contrato: valores, aplicação na raiz e preferência do sistema

- **O quê:** criar as listas tipadas e os tipos dos valores de tema e de movimento, as funções que aplicam cada valor na raiz conforme o contrato, o leitor interno da preferência do sistema (tema escuro e movimento reduzido) e o dublê da consulta de preferência para os testes.
- **Onde:** uma pasta nova em `src/components/` para as preferências (nome a critério do dev, por exemplo `src/components/preference/`), seus testes em `src/components/test/` e o dublê em `src/testing/`.
- **Dev:** Tiago
- **Depende de:** nada (os valores do movimento dependem de D-01 aprovada)
- **Reaproveita:** o modelo de `useSyncExternalStore` com retrato fixo de servidor de `useTheme` e `useMotion` do portfólio, sem a parte de armazenamento; o padrão de lista tipada de `src/components/icon/iconNames.ts` e `IconName.ts`.
- **Atende:** RN-03, RN-04, RN-06; CA-02, CA-08 (escuta), CA-09, CA-21, CA-33, CA-34, CA-35 (aplicação)
- **Pronto quando:**
  - Aplicar claro e escuro põe o atributo de tema com o valor certo; sistema tira o atributo; reduzido põe o atributo de movimento; sistema tira; o valor normal da D-01 faz o que ela decidir. Os testes usam uma raiz criada no próprio teste.
  - O leitor devolve o retrato do servidor sem janela, o valor real no navegador, acompanha o aviso de mudança da consulta e deixa de escutar ao sair da tela.
  - Sem a consulta no navegador, devolve o retrato do servidor sem erro.
  - Importar os arquivos novos sem janela não dá erro.
  - Gate verde.
- **Teste:** unitário (Vitest) e de servidor (node:test). Deve falhar primeiro: "aplicar sistema tira o atributo de tema da raiz".
- **Gate:** `npx tsc` e `npm test`.
- **Modelo:** padrao
- **Status:** pendente

### T1b [P] Ícone de sistema (condicional, só se D-07 decidir por ícone novo)

- **O quê:** acrescentar ao kit o ícone escolhido para sistema, ajustando o contrato de ícones.
- **Onde:** `src/components/icon/iconNames.ts`, `src/components/icon/iconDrawings.tsx`, `src/components/test/iconContract.test.tsx`, `src/components/test/iconEquivalence.test.tsx` e `src/components/test/portfolioIconDrawings.ts`.
- **Dev:** Tiago
- **Depende de:** nada (roda junto com T1, sem arquivo em comum)
- **Reaproveita:** o vocabulário Lucide dos ícones existentes.
- **Atende:** D-07; CA-15, CA-29
- **Pronto quando:** o ícone novo segue o contrato (área 24, traço 2, cor do texto, pontas arredondadas); a mudança nos testes de contrato e de equivalência com o portfólio segue o que D-07 decidir e a justificativa vai no relato; gate verde.
- **Teste:** unitário. Deve falhar primeiro: "a lista de ícones tem o ícone de sistema".
- **Gate:** `npx tsc` e `npm test`.
- **Modelo:** padrao
- **Status:** pendente

### T2 [P] Controle de tema: grupo de três opções, teclado, servidor e ativação

- **O quê:** criar o controle de tema nos dois formatos, como grupo de rádio com as três opções, nomes por propriedade, setas com volta, Home, End, Enter e Espaço, aplicação na raiz ao escolher e quando o valor muda depois de aparecer, nada escrito ao aparecer, e os testes de servidor e de ativação.
- **Onde:** `src/components/ThemeToggle.tsx`, `src/components/test/ThemeToggle.test.tsx` e `src/components/test/ThemeToggle.server.test.ts`. Sem tocar em `src/index.ts` nem no CSS.
- **Dev:** Tiago (ou um segundo dev de frontend, em paralelo com T3)
- **Depende de:** T1 (e T1b, se existir)
- **Reaproveita:** `IconButton` e `Button` com ícone, `runAxe`, `renderOnServer`, o bloco de `expectTypeOf` de `IconButton.test.tsx`, o teste de servidor de `CopyButton.server.test.ts`, o teste de ativação sem diferença de `src/catalog/test/hydrateComponentSamples.test.tsx` e o tratamento de setas com volta do `DropdownMenu`.
- **Atende:** RN-01 a RN-10, RN-20, RN-21, RN-22; CA-01, CA-02, CA-03, CA-04, CA-05, CA-06, CA-07, CA-08, CA-09, CA-10, CA-20 a CA-29
- **Pronto quando:**
  - Grupo com papel de grupo de rádio e nome passado; três opções com papel de rádio, nomes passados e só a do valor marcada como selecionada; só ela é parada do Tab.
  - Clique, Enter e Espaço escolhem; setas para a direita e para baixo vão à seguinte e escolhem; para a esquerda e para cima, à anterior; volta nas pontas; Home e End vão à primeira e à última e escolhem.
  - Escolher aplica na raiz e chama `onChange` uma vez com o valor; escolher a já selecionada não chama nem mexe na raiz.
  - Com a raiz já com atributo diferente do valor, aparecer não muda a raiz; mudar o valor depois aplica.
  - Com sistema selecionado, a troca de preferência do sistema não muda a seleção nem escreve na raiz.
  - Formato com texto mostra ícone e nome; formato só ícone mostra só o ícone, com o nome como nome acessível. Nenhum texto do kit.
  - Checagem de tipos recusa a falta de `value`, `onChange`, `label`, `lightLabel`, `darkLabel` ou `systemLabel`, e valor fora da lista.
  - `runAxe` sem violação nos dois formatos e com cada valor selecionado.
  - O teste de servidor (node:test) confirma que não há janela e desenha os dois formatos com cada valor, com a opção certa selecionada.
  - No teste de componente (Vitest), desenhar no servidor e ativar no navegador simulado, com o dublê dizendo "sistema escuro", não dá aviso de diferença, como em `hydrateComponentSamples.test.tsx`.
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "o grupo anuncia três opções com a do valor recebido selecionada".
- **Gate:** `npx tsc` e `npm test`.
- **Modelo:** padrao
- **Status:** pendente

### T3 [P] Controle de movimento: botão pressionado, estado do sistema, servidor e ativação

- **O quê:** criar o controle de movimento nos dois formatos, como botão pressionado ou não, com o nome por propriedade, o estado vindo do valor e da preferência do sistema, a troca pela regra da D-01, aplicação na raiz ao escolher e quando o valor muda depois de aparecer, nada escrito ao aparecer, e os testes de servidor e de ativação.
- **Onde:** `src/components/MotionToggle.tsx`, `src/components/test/MotionToggle.test.tsx` e `src/components/test/MotionToggle.server.test.ts`. Sem tocar em `src/index.ts` nem no CSS.
- **Dev:** Tiago (ou um segundo dev de frontend, em paralelo com T2)
- **Depende de:** T1; D-01 aprovada
- **Reaproveita:** `IconButton` e `Button` com o ícone `motion`, `runAxe`, `renderOnServer`, os mesmos modelos de teste de T2 e o `MotionToggle` do portfólio como referência de formato.
- **Atende:** RN-01 a RN-10, RN-30, RN-31, RN-32; CA-01, CA-02, CA-03, CA-04, CA-05, CA-06, CA-07, CA-08, CA-09, CA-10, CA-30 a CA-36
- **Pronto quando:**
  - Botão com o nome passado, que não muda com o estado, e marcação de pressionado conforme CA-31; acompanha a troca de preferência do sistema sem escrever na raiz.
  - Clique, Enter e Espaço trocam pela regra de CA-33, CA-34 e CA-35 (D-01), aplicando na raiz e chamando `onChange` uma vez.
  - Com a raiz já com atributo diferente do valor, aparecer não muda a raiz; mudar o valor depois aplica.
  - Formato com texto mostra o ícone e o nome; formato só ícone mostra só o ícone, com o nome como nome acessível. Nenhum texto do kit.
  - Checagem de tipos recusa a falta de `value`, `onChange` ou `label`, e valor fora da lista.
  - `runAxe` sem violação nos dois formatos, pressionado e não pressionado.
  - O teste de servidor (node:test) confirma que não há janela e desenha os dois formatos com cada valor.
  - No teste de componente (Vitest), desenhar no servidor e ativar no navegador simulado, com o dublê dizendo "movimento reduzido", não dá aviso de diferença e o botão fica pressionado logo depois.
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "sem escolha e com o sistema pedindo movimento reduzido, o botão aparece pressionado".
- **Gate:** `npx tsc` e `npm test`.
- **Modelo:** padrao
- **Status:** pendente

### T4 Exportações do kit

- **O quê:** exportar os dois controles e os tipos dos valores pelo kit e acrescentá-los à lista de componentes do teste de build.
- **Onde:** `src/index.ts` (linhas novas, sem reordenar o resto) e a lista `componentNames` de `scripts/test/build.test.ts`.
- **Dev:** Tiago
- **Depende de:** T2 e T3
- **Reaproveita:** o formato das exportações existentes e do tipo `IconName`.
- **Atende:** critérios de sucesso; CA-05 (importação)
- **Pronto quando:** o teste de build espera os dois controles exportados e falha antes da exportação; o pacote gerado exporta os dois e os tipos; o projeto de exemplo do teste de build passa na checagem de tipos usando-os; gate verde, mais `npm run build`.
- **Teste:** de build (node:test). Deve falhar primeiro: "exporta exatamente os componentes do kit", com os dois nomes novos na lista.
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** economico
- **Status:** pendente

### T5 Visual dos dois controles

- **O quê:** escrever o visual dos dois controles conforme a orientação da Helena registrada no Desenho: formatos, selecionado e pressionado, foco, alto contraste, celular e transição.
- **Onde:** fim de `src/styles/components.css` (só regras novas, no fim) e testes de estilo novos em `src/styles/test/`; os componentes só se precisarem de classe nova.
- **Dev:** Tiago
- **Depende de:** T4; orientação da Helena (D-05 e D-06)
- **Reaproveita:** o `IconButton` e o `Button` sem regra nova de tamanho, e os auxiliares de teste de estilo de `src/styles/test/` (`findRules`, `availableHover`, `extractMediaBlocks`, o formato de `forcedColors.test.ts` e de `iconButtonMotion.test.ts`).
- **Atende:** RN-08, RN-11, RN-12, RN-15; CA-11, CA-12, CA-14, CA-15
- **Pronto quando:** selecionado e pressionado visíveis sem depender só de cor, com contraste de pelo menos 3:1 nos dois temas; regra de alto contraste com cor do sistema para o selecionado e o pressionado; alvo mínimo `var(--hit-min)` em cada opção e no botão; transições com `var(--dur-fast)` e sem animação com movimento reduzido; só variáveis de tokens, classes `uk-`, nenhuma cor nova; as checagens de estilo existentes passam sem alteração; gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "no alto contraste, a opção selecionada do tema usa cor do sistema".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T6 Catálogo: amostras interativas dos dois controles

- **O quê:** acrescentar ao catálogo as amostras dos dois controles, nos dois formatos e em todos os estados, com interação de verdade e textos de exemplo escritos só no catálogo, e conciliar com a troca de tema do cabeçalho do catálogo conforme D-03.
- **Onde:** um arquivo novo de amostras em `src/catalog/` (por exemplo `preferenceSamples.tsx`), espalhado em `src/catalog/componentSamples.tsx` com uma linha, como `overlaySamples`; testes em `src/catalog/test/`; e o que D-03 decidir sobre o cabeçalho (`src/catalog/buildCatalogHtml.ts` e `src/catalog/initThemeSwitcher.ts`).
- **Dev:** Tiago
- **Depende de:** T5; D-03
- **Reaproveita:** o contrato `ComponentSample`, `overlaySamples.tsx` como modelo de amostra com estado e o teste de ativação de `hydrateComponentSamples.test.tsx`.
- **Atende:** RN-13, RN-15; CA-12 e CA-13 (conferência no catálogo)
- **Pronto quando:**
  - Cada controle tem amostra nos dois formatos; escolher muda de verdade o tema e o movimento da página do catálogo, e a escolha atual aparece numa linha de estado da amostra.
  - A amostra ativa sem aviso de diferença.
  - A troca de tema do catálogo segue D-03 sem estado desencontrado entre cabeçalho e amostras.
  - Em tela de computador o restante do catálogo aparece como antes; em celular (360 pixels) não há rolagem lateral.
  - A Helena revisa a aparência no catálogo; o resultado vai no relato.
  - Gate verde, mais `npm run catalog` sem erro.
- **Teste:** unitário (Vitest, montando as amostras). Deve falhar primeiro: "a amostra do controle de tema escolhe escuro e a página fica com o tema escuro".
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** padrao
- **Status:** pendente

### T7 Wiki: páginas, script de exemplo e listas

- **O quê:** criar uma página para cada controle, com exemplo de uso e de persistência fora do kit, documentar o script de exemplo que aplica tema e movimento antes de pintar, e atualizar as listas e os fundamentos.
- **Onde:** no clone `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`): páginas novas `Componente-ThemeToggle.md` e `Componente-MotionToggle.md`; linhas novas em `Componentes.md` (tabela e contagem), `_Sidebar.md` (bloco Componentes); em `Componentes-que-faltam.md`, o bloco "Tema e movimento" sai inteiro (título, as duas linhas e a frase sobre o Roadmap), e a contagem da página é corrigida; `Roadmap-do-pacote-npm.md` (a pergunta "Quem controla a troca" vira decisão: o kit oferece os controles, a persistência é de quem usa); `Fundamentos-Temas-e-Icones.md` (onde diz que a decisão está aberta) e, se couber, `Fundamentos-Movimento-e-Estados.md` com o link para o controle.
- **Dev:** Tiago
- **Depende de:** T6
- **Reaproveita:** o roteiro de `Componente-IconButton.md` e de `Componente-DropdownMenu.md` (quando usar, quando não usar, propriedades, exemplo, aparência, acessibilidade).
- **Atende:** RN-14; critérios de sucesso
- **Pronto quando:**
  - Cada página descreve o que foi entregue: valores, formatos, teclado (setas, Home, End, Enter, Espaço), estado vindo do sistema, comportamento da D-01, que nada é escrito ao aparecer, e que nenhum texto vem do kit.
  - O exemplo de persistência guarda a escolha fora do kit (por exemplo, no armazenamento do navegador), inicia o valor a partir dela e mostra onde atualizar a cor da barra do navegador e sincronizar entre abas, se D-08 confirmar.
  - O script de exemplo segue o contrato do kit: sistema não põe atributo nenhum (diferente do script do portfólio, que transforma sistema em claro ou escuro fixo); ele lê a mesma chave que o exemplo de persistência usa.
  - A contagem de componentes soma a partir do que estiver no clone (hoje 20).
  - Antes de editar, `git pull --rebase` no clone. Commit local com caminhos explícitos, `git commit -m "Docs :bulb: [#47] ..." -- <arquivos>`, sem push. `git show --stat HEAD` mostra só os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das páginas e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** pendente

### T8 Gate final

- **O quê:** rodar as checagens completas depois de todas as tarefas e, se #15, #16 (lote B), #18 ou #46 tiverem entrado antes na `main`, depois de atualizar a branch com ela (incluindo as amostras de servidor da #18 para os dois controles).
- **Onde:** worktree da tarefa.
- **Dev:** Tiago
- **Depende de:** T1 a T7
- **Reaproveita:** os comandos do `package.json`.
- **Atende:** critérios de sucesso; CA-13, CA-15
- **Pronto quando:** `npx tsc`, `npm test` e `npm run build` passam, com a contagem de testes registrada; `npm run catalog` sem erro; nenhum teste existente alterado (salvo D-07, justificado).
- **Teste:** nenhum novo.
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** economico
- **Status:** pendente

## Dúvidas

### Decididas

Usuário, antes da especificação:

- Controle de tema com três opções de escolha única: claro, escuro e sistema (RN-20).
- Controle de movimento como um botão de dois estados, anunciado como pressionado (RN-30).
- Persistência fora do kit, sem ajuda embutida; o kit aplica os atributos na raiz conforme o contrato (RN-02, RN-03).
- O script que aplica o tema antes de pintar entra só como exemplo na wiki; o efeito de transição de tema do portfólio não entra (RN-14, RN-16).
- Regras gerais: nenhum texto padrão, servidor sem diferença, acessibilidade, teclado com setas no grupo, alvo de toque, duração curta, só tokens e prefixo `uk-`, catálogo interativo e wiki (RN-01, RN-06 a RN-14).

### Dúvidas em aberto

Usuário:

- **D-01: movimento normal quando o sistema pede movimento reduzido.** O contrato do kit diz que, sem o atributo de movimento, vale a preferência do sistema. Pela regra "normal tira o atributo", quem tem o sistema pedindo movimento reduzido vê o botão pressionado (CA-31) e, ao acioná-lo, nada muda: o atributo já não existe, o movimento continua reduzido e o botão continua pressionado. O botão fica preso. O portfólio evita isso gravando sempre "normal" ou "reduzido" na raiz, e a wiki já diz que qualquer outro valor de movimento vence o sistema. **Recomendação:** manter "normal tira o atributo" quando o sistema não pede movimento reduzido e, só quando o sistema pede, escrever o valor de movimento normal que vence o sistema. Isso exige que o valor tenha três estados (reduzido, normal e sem escolha), embora o botão continue de dois estados (CA-35 e Contratos).
- **D-02: o que o controle escreve ao aparecer.** Se o controle aplicar o valor na raiz assim que aparece, quem ativa a página com um valor provisório (como o portfólio faz hoje, com um valor fixo no servidor) desfaz o que o script da página aplicou e refaz em seguida, e o tema pisca. **Recomendação:** o controle nunca escreve ao aparecer; escreve só quando a pessoa escolhe e quando o valor recebido muda depois (CA-07, CA-28). O kit também não lê a raiz para descobrir o valor inicial: quem usa o kit inicia o valor pela mesma fonte que o script lê, como a wiki vai mostrar.
- **D-03: dois seletores de tema no catálogo.** O cabeçalho do catálogo já tem a troca de tema própria dele (claro, escuro e automático, guardada no navegador). Uma amostra do controle de tema que mude o tema da página deixa o cabeçalho mostrando a escolha errada e a escolha guardada desencontrada. **Recomendação:** trocar a troca do cabeçalho pelo próprio controle de tema do kit, mantendo o script do catálogo que aplica o tema antes de pintar como exemplo vivo do script documentado; a alternativa é a amostra só mostrar o controle sem aplicar à página, o que não é interação de verdade.
- **D-07 (com a Helena): ícone da opção sistema.** O kit não tem ícone de tela ou de computador; os que existem são os 23 do portfólio. Acrescentar um ícone novo muda o contrato de ícones (a contagem de 23 nos testes e na wiki) e quebra o teste que exige que o kit tenha exatamente os ícones do portfólio, que teria de ser ajustado para aceitar ícones só do kit. **Recomendação:** reaproveitar `settings` (engrenagem, "automático") nesta entrega, sem mexer no contrato; se a Helena preferir um ícone de tela, ele entra pela T1b, com a mudança dos testes justificada.
- **D-08: o que o portfólio faz hoje e fica com quem usa o kit.** Atualizar a cor da barra do navegador e sincronizar a escolha entre abas ficam fora do kit, feitos por quem usa na ação de mudança, e a wiki mostra como. **Recomendação:** confirmar como fora do escopo.

Designer (Helena), com ciência do usuário na D-04:

- **D-04: o controle de tema mostra o tema que o sistema está usando?** Com a opção sistema selecionada, o controle pode só mostrar "sistema" ou também indicar se o resultado é claro ou escuro (por exemplo, trocando o ícone da opção). **Recomendação:** não indicar; a opção sistema fica selecionada e a página já mostra o tema (CA-27). Atenção, usuário: com essa recomendação, o critério da issue "acompanha a mudança de preferência do sistema" vale no controle de tema só porque nada nele muda (a seleção continua "sistema" e a raiz continua sem atributo); no controle de movimento ele muda o estado visível (CA-32).
- **D-05: formato só ícone do controle de tema.** **Recomendação:** três botões de ícone lado a lado (sol, lua e o ícone de D-07), com o selecionado destacado, mantendo o padrão de rádio. A alternativa, um único botão que gira entre as três opções, esconde quais opções existem e qual está escolhida, e foi descartada. A forma final é da Helena.
- **D-06: orientação visual completa** (selecionado e pressionado, formato com texto, celular e alto contraste), a registrar em "Orientação visual" no Desenho antes de T5. **Recomendação:** a proposta de partida do Desenho, com indicação do selecionado que não dependa só de cor e contraste de 3:1, sem repetir o 2,27:1 do botão do catálogo registrado em "Pontos a revisar".

Product-owner:

- Nenhuma além das acima: as regras de negócio vieram do usuário e da issue.

### Propostas desta especificação, a aprovar com ela

- Nomes `ThemeToggle` e `MotionToggle`, os mesmos da lista "Componentes que faltam" da wiki e do portfólio.
- Padrão de rádio no controle de tema, com escolha que segue o foco, volta nas pontas e Home e End (RN-21, CA-24, CA-25; justificativa no Desenho).
- Escolher a opção já selecionada não avisa de novo (CA-22).
- Ao sair da tela, a escolha continua aplicada na raiz (CA-08).
- Sem a consulta de preferência no navegador, vale tema claro e movimento normal (CA-09).
- Formato padrão `"icon"`, como no portfólio.
