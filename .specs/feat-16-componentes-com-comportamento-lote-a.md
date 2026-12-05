# Componentes com comportamento, lote A: diálogo, ampliação de imagem e menu suspenso

> Status: em-revisao
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/16-componentes-com-comportamento-lote-a
> Criada em: 2026-12-05

Issue: #16 (lote A de dois; o lote B sai em outro PR)

## Objetivo

Levar ao kit três componentes com comportamento que o portfólio ainda mantém por conta própria:

1. **Diálogo** (Modal): janela sobre a página, que prende o foco, fecha com Esc, devolve o foco a quem a abriu e trava a rolagem da página enquanto está aberta.
2. **Ampliação de imagem** (Lightbox): mostra uma imagem grande sobre a página e funciona só com o teclado.
3. **Menu suspenso**: um botão que abre e fecha um painel de opções e funciona só com o teclado.

Cada um nasce com teste escrito antes, passa na verificação automática de acessibilidade, carrega sem acessar a janela do navegador (para funcionar em sites renderizados no servidor), aparece no catálogo e ganha página na wiki.

Sem eles, o portfólio não consegue usar o kit por inteiro.

## Regras

Gerais (valem para os três):

- RN-01: Nenhum componente novo traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela (título do diálogo, rótulo do botão de fechar, texto alternativo e legenda da imagem, nome do menu, nome de cada opção) chega por propriedade. (usuário)
- RN-02: Cada componente tem os testes escritos antes do código, vistos falhando pelo motivo certo. (issue #16)
- RN-03: Cada componente passa na verificação automática de acessibilidade do kit no uso correto. (issue #16)
- RN-04: Importar o kit não acessa a janela do navegador; o componente fechado pode ser renderizado no servidor. (issue #16)
- RN-05: Cada componente aparece no catálogo do kit. (issue #16)
- RN-06: Cada componente tem página na wiki, no mesmo roteiro das páginas existentes, e entra nas listas de componentes da wiki. (issue #16)
- RN-07: O visual (cores, espaços, cantos, sombras, animação, aparência no celular) é decidido pela designer, Helena. Usa só os tokens que já existem e classes com o prefixo `uk-`, como todo o kit. A issue não define o visual. (usuário)
- RN-08: Os componentes existentes continuam iguais, na aparência e no comportamento. (usuário)

Diálogo:

- RN-09: O diálogo prende o foco: enquanto aberto, o Tab e o Shift+Tab só circulam pelo que está dentro dele. (issue #16)
- RN-10: O diálogo fecha com a tecla Esc. (issue #16)
- RN-11: Ao fechar, o foco volta para o elemento que estava com o foco quando o diálogo abriu, se ele ainda estiver na página. (issue #16)
- RN-12: Enquanto o diálogo está aberto, a página atrás dele não rola. Ao fechar, a rolagem volta a ser como era antes. (issue #16)
- RN-13: O diálogo tem nome para o leitor de tela, vindo do título passado por propriedade, e um botão de fechar com rótulo passado por propriedade. (usuário, pela RN-01)

Ampliação de imagem:

- RN-14: A ampliação de imagem funciona só com o teclado: dá para chegar a todos os seus controles, usá-los e fechá-la sem mouse. (issue #16)
- RN-15: A imagem ampliada tem texto alternativo passado por propriedade. A ampliação tem nome para o leitor de tela e botão de fechar com rótulo, ambos por propriedade. (usuário, pela RN-01)

Menu suspenso:

- RN-16: O menu suspenso funciona só com o teclado: dá para abrir, chegar às opções, escolher uma e fechar sem mouse. (issue #16)
- RN-17: O botão que abre o menu tem nome para o leitor de tela passado por propriedade e informa ao leitor de tela se o menu está aberto ou fechado. (usuário, pela RN-01)

## Critérios de aceite

Gerais:

- CA-01: QUANDO quem usa o kit tenta usar um dos três componentes sem um texto obrigatório (por exemplo, sem o título do diálogo ou sem o rótulo do botão de fechar) ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-01)
- CA-02: QUANDO um dos três componentes é mostrado sem nenhum texto passado por quem usa ENTÃO o sistema NÃO DEVE mostrar nem anunciar nenhum texto escrito pelo kit. (RN-01)
- CA-03: QUANDO cada componente é usado do jeito certo, aberto e fechado ENTÃO a verificação automática de acessibilidade NÃO DEVE acusar violação. (RN-03)
- CA-04: QUANDO o kit é importado num ambiente sem janela de navegador (como um servidor) ENTÃO a importação DEVE funcionar sem erro, e cada um dos três componentes, fechado, DEVE ser renderizado sem erro. (RN-04)
- CA-05: QUANDO alguém abre o catálogo ENTÃO DEVE encontrar os três componentes, cada um com o nome e uma amostra. A forma da amostra depende da dúvida D-01. (RN-05)
- CA-06: QUANDO alguém abre o catálogo num computador ENTÃO o que já existia (tokens, ícones e o que mais houver) DEVE aparecer como antes. (RN-08)
- CA-07: QUANDO alguém lê a wiki ENTÃO DEVE encontrar uma página para cada componente novo, com quando usar, propriedades, exemplo, aparência e acessibilidade, e os três nas listas de componentes. (RN-06)
- CA-08: QUANDO cada componente é aberto num celular (tela estreita, toque) ENTÃO ele DEVE caber na tela sem rolagem lateral e o botão de fechar e as opções DEVEM ter o alvo de toque mínimo do kit; os demais detalhes de aparência seguem a orientação da Helena. (RN-07)
- CA-09: QUANDO a suíte completa roda depois da entrega ENTÃO os testes dos componentes existentes DEVEM passar sem alteração. (RN-08)

Diálogo:

- CA-10: QUANDO o diálogo está fechado ENTÃO o sistema NÃO DEVE mostrar nada dele na tela nem para o leitor de tela. (RN-13)
- CA-11: QUANDO o diálogo abre ENTÃO o leitor de tela DEVE anunciá-lo como diálogo, com o título passado como nome, e o resto da página DEVE ficar fora do alcance enquanto ele está aberto. (RN-09, RN-13)
- CA-12: QUANDO o foco está no último elemento focável do diálogo e a pessoa aperta Tab ENTÃO o foco DEVE ir para o primeiro elemento focável do diálogo; QUANDO está no primeiro e aperta Shift+Tab ENTÃO DEVE ir para o último. (RN-09)
- CA-13: QUANDO o diálogo não tem nenhum elemento focável além do botão de fechar e a pessoa aperta Tab ou Shift+Tab ENTÃO o foco DEVE continuar dentro do diálogo. (RN-09)
- CA-14: QUANDO o diálogo está aberto e a pessoa aperta Esc ENTÃO o sistema DEVE pedir o fechamento a quem usa o kit (avisando pela ação de fechar). (RN-10)
- CA-15: QUANDO a pessoa clica ou aciona pelo teclado o botão de fechar ENTÃO o sistema DEVE pedir o fechamento a quem usa o kit. (RN-10, RN-13)
- CA-16: QUANDO o diálogo fecha ENTÃO o foco DEVE voltar ao elemento que o tinha antes de ele abrir. (RN-11)
- CA-17: QUANDO o diálogo fecha e o elemento que tinha o foco antes já saiu da página ENTÃO o sistema NÃO DEVE dar erro. (RN-11)
- CA-18: QUANDO o diálogo abre ENTÃO a página atrás NÃO DEVE rolar; QUANDO ele fecha ENTÃO a rolagem DEVE voltar ao estado de antes. (RN-12)
- CA-19: QUANDO o diálogo sai da tela sem passar pelo fechamento (por exemplo, a tela de quem usa o kit some) ENTÃO a rolagem da página DEVE voltar e nenhum atalho de teclado do diálogo DEVE continuar ativo. (RN-10, RN-12)
- CA-20: QUANDO o diálogo abre ENTÃO o foco DEVE ir para dentro dele. Para qual elemento depende da dúvida D-04. (RN-09)

Ampliação de imagem:

- CA-21: QUANDO a ampliação está fechada ENTÃO o sistema NÃO DEVE mostrar nada dela. (RN-15)
- CA-22: QUANDO a ampliação abre ENTÃO o leitor de tela DEVE anunciá-la com o nome passado por propriedade e a imagem DEVE ter o texto alternativo passado por propriedade. (RN-15)
- CA-23: QUANDO a ampliação está aberta e a pessoa usa só o teclado ENTÃO DEVE conseguir chegar ao botão de fechar com Tab e acioná-lo com Enter ou Espaço, e o foco DEVE ficar dentro da ampliação enquanto ela estiver aberta. (RN-14)
- CA-24: QUANDO a ampliação fecha ENTÃO o foco DEVE voltar ao elemento que o tinha antes de ela abrir, e a rolagem da página, se tiver sido travada, DEVE voltar. Se a ampliação trava a rolagem depende da dúvida D-07. (RN-14)
- CA-25: QUANDO a ampliação está aberta e a pessoa aperta Esc ENTÃO o sistema DEVE pedir o fechamento. **Depende da dúvida D-07.** (RN-14)
- CA-26: QUANDO uma legenda é passada ENTÃO ela DEVE aparecer junto da imagem; sem legenda, nada é mostrado no lugar. (RN-15)

Menu suspenso:

- CA-27: QUANDO o menu está fechado ENTÃO o botão DEVE informar ao leitor de tela que está fechado, e as opções NÃO DEVEM estar visíveis nem ao alcance do Tab. (RN-17)
- CA-28: QUANDO a pessoa aciona o botão com clique, Enter ou Espaço ENTÃO o menu DEVE abrir e o botão DEVE informar que está aberto; acionando de novo, o menu DEVE fechar. (RN-16, RN-17)
- CA-29: QUANDO o menu está aberto e a pessoa usa só o teclado ENTÃO DEVE conseguir chegar a cada opção e escolhê-la. Se o caminho é o Tab ou as teclas de seta depende das dúvidas D-09 e D-10. (RN-16)
- CA-30: QUANDO a pessoa escolhe uma opção ENTÃO o sistema DEVE avisar quem usa o kit qual opção foi escolhida. Se o menu fecha depois da escolha depende da dúvida D-11. (RN-16)
- CA-31: QUANDO o menu está aberto e a pessoa aperta Esc ENTÃO o menu DEVE fechar e o foco DEVE voltar ao botão. **Depende da dúvida D-12.** (RN-16)
- CA-32: QUANDO o menu está aberto e o foco sai dele (Tab para fora, ou clique fora) ENTÃO o comportamento segue a resposta da dúvida D-08. **Depende da dúvida D-08.** (RN-16)
- CA-33: QUANDO o menu está aberto ENTÃO a página atrás DEVE continuar rolando normalmente (o menu não trava a rolagem). (RN-16)

## Critérios de sucesso

- Os três componentes estão exportados pelo kit, com tipos, e o portfólio consegue trocar os seus por eles sem perder comportamento descrito nos critérios.
- Cada componente tem testes escritos antes, vistos falhando, cobrindo caminho feliz, limites e erros.
- A verificação automática de acessibilidade passa nos três.
- A importação e a renderização do componente fechado funcionam sem janela de navegador.
- Os três aparecem no catálogo e na wiki (só no clone local, sem envio antes do merge).
- Typecheck, suíte completa e build passam ao fim de cada fase, sem teste existente alterado.

## Fora do escopo

- Lote B da issue #16: entrada ao rolar, seção com título, alternador entre esqueleto, erro e dados, e cartão de estado. Saem em outro PR.
- Componentes da issue #15 e o módulo de Markdown da issue #17.
- Detalhes visuais que a issue não define: ficam com a Helena (RN-07).
- Imagem com reserva quando a imagem não carrega: o portfólio usa um componente próprio para isso, que não existe no kit. Ver dúvida D-14.
- Navegação entre várias imagens na ampliação, enquanto a dúvida D-13 não for respondida.
- Envio (push) da wiki: só depois do merge, com autorização do usuário.
- Mudanças nos componentes existentes.

## Desenho

### Como as partes se encaixam

- **Comportamento de camada**: uma peça interna, usada pelo diálogo e, se a dúvida D-06 confirmar, pela ampliação de imagem. Ela cuida de prender o foco, ouvir o Esc, devolver o foco ao fechar e travar a rolagem. Só age no navegador, depois que o componente aparece na tela, nunca na importação.
- **Diálogo** e **ampliação de imagem**: só existem na tela quando abertos. São colocados no fim da página (fora da árvore de quem usa o kit) para ficarem por cima de tudo. Fechados, não desenham nada, o que permite renderizar no servidor.
- **Menu suspenso**: fica no lugar onde é usado (não sobe para o fim da página) e não trava a rolagem.
- **Abrir e fechar é controlado por quem usa o kit** (proposta desta especificação, igual ao portfólio): o diálogo e a ampliação recebem se estão abertos e uma ação de fechar; Esc e o botão de fechar só chamam essa ação. O menu, por ser mais simples, pode guardar o próprio estado de aberto. Proposta, a confirmar na revisão.
- **Trava de rolagem**: feita com uma classe com prefixo `uk-` na página e uma regra no CSS do kit, para poder ser conferida no teste. Ao fechar, a página volta exatamente ao estado de antes, inclusive se outra coisa já a tinha travado (ver D-05).
- **Visual**: classes `uk-modal...`, `uk-lightbox...` e `uk-menu...` (nomes finais com a Helena) no CSS único do kit, usando só tokens existentes.

### Contratos (proposta, nomes finais na implementação)

Diálogo:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `open` | sim | Se está aberto |
| `onClose` | sim | Chamada no Esc e no botão de fechar |
| `title` | sim | Título visível e nome do diálogo para o leitor de tela |
| `closeLabel` | sim | Rótulo do botão de fechar (vai para o IconButton existente) |
| `children` | sim | Conteúdo |
| `footer` | não | Área de ações no rodapé |

Ampliação de imagem:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `open` | sim | Se está aberta |
| `onClose` | sim | Chamada pelo botão de fechar (e pelo Esc, se D-07 confirmar) |
| `label` | sim | Nome da ampliação para o leitor de tela |
| `closeLabel` | sim | Rótulo do botão de fechar |
| `src` | sim | Endereço da imagem |
| `alt` | sim | Texto alternativo (ver D-15 sobre texto vazio) |
| `caption` | não | Legenda visível |

Menu suspenso (depende de D-09):

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `label` | sim | Nome do botão para o leitor de tela |
| `icon` ou conteúdo do botão | a definir | O que aparece no botão (ver D-16) |
| `items` ou `children` | sim | As opções, cada uma com o próprio texto; formato depende de D-09 |
| `onSelect` | depende de D-09 | Chamada com a opção escolhida |

### Verificação sem janela de navegador

O `node --test` do projeto só lê arquivos `.ts` e o Node não carrega `.tsx` sozinho; o cabeçalho de ambiente do Vitest é um comentário, que as regras proíbem. O teste de servidor usa uma destas duas saídas, à escolha do dev, registrada no relato da tarefa:

- um teste `node:test` que carrega o kit pelo `runnerImport` do Vite, como o gerador do catálogo já faz, e renderiza os componentes fechados com a renderização de servidor do React; ou
- um projeto separado do Vitest, com ambiente `node`, declarado na configuração do Vitest.

Em qualquer saída, o teste confere que não existe janela global antes de importar.

## Plano de execução

Um único dev (Tiago) e arquivos compartilhados entre os componentes (exportações do kit e CSS único), por isso as tarefas de código são sequenciais e nenhuma é `[P]` entre si. Só a wiki, que é outro repositório, poderia andar em paralelo, mas ela descreve o que foi entregue e por isso fica no fim. Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

Cada tarefa de código é um commit, com o teste escrito primeiro e visto falhando: `Feat :sparkles: [#16] ...` (teste e código juntos) ou `Test :test_tube: [#16] ...` (só teste). Wiki: `Docs :bulb: [#16] ...`, commit local no clone, sem push.

**Trabalho em paralelo com a issue #15.** Outra dev mexe, em outra worktree, nos mesmos arquivos compartilhados: exportações do kit, CSS dos componentes, catálogo e wiki. Nesses arquivos, só acrescente linhas, no fim do bloco correspondente, sem reorganizar, reordenar nem reformatar o que já existe. A branch que ficar pronta por último atualiza a branch com a `main` (mesclagem, resolvendo conflitos só somando as linhas das duas) antes de abrir o PR, e roda o gate de fase de novo. Na wiki, o clone é o mesmo: `git pull --rebase` antes de editar, commit só com os arquivos tocados, e a contagem de componentes nas páginas de visão geral é corrigida por quem commitar por último.

**Visual.** As tarefas de visual (T4, T7 e T11) só começam com a orientação da Helena em mãos. As outras tarefas não dependem dela.

- Fase 1 (sequencial, diálogo): T1 → T2 → T3 → T4
  - Gate de fase: `npx tsc`, `npm test` (testes Node e Vitest) e `npm run build`.
- Fase 2 (sequencial, ampliação de imagem): T5 → T6 → T7
  - Gate de fase: o mesmo.
- Fase 3 (sequencial, menu suspenso): T8 → T9 → T10 → T11
  - T9 e T10 só começam depois das respostas de D-08 a D-12.
  - Gate de fase: o mesmo.
- Fase 4 (sequencial, catálogo): T12 → T13
  - T13 só começa depois da resposta de D-01.
  - Gate de fase: o mesmo, mais `npm run catalog` e abrir o catálogo gerado em tela de computador e de celular.
- Fase 5 (wiki): T14
  - Gate de fase: releitura das páginas e `git show --stat HEAD` no clone.
- Fase 6: T15 (gate final, antes do reviewer).

O projeto não tem linter, formatador nem CI em `.github/workflows`; lint e formatação não se aplicam. A checagem de tipos é rápida e fica no gate de cada tarefa de código.

## Tarefas

### T1 Diálogo: estrutura, nome e botão de fechar

- **O quê:** criar o diálogo que, aberto, aparece no fim da página como diálogo modal, com o título como nome, o botão de fechar com rótulo vindo por propriedade e o conteúdo; fechado, não desenha nada.
- **Onde:** `src/components/Modal.tsx`, `src/components/test/Modal.test.tsx` e uma linha nova no fim das exportações de componentes em `src/index.ts`.
- **Dev:** Tiago
- **Depende de:** nada
- **Reaproveita:** `IconButton` com o ícone `close` para o botão de fechar, `runAxe` e o padrão de testes de `IconButton.test.tsx` (inclusive o bloco de `expectTypeOf`).
- **Atende:** RN-01, RN-03, RN-13; CA-01, CA-02, CA-03 (diálogo), CA-10, CA-11, CA-15
- **Pronto quando:**
  - Fechado: nada na página. Aberto: `role="dialog"`, `aria-modal="true"`, nome vindo do título, botão de fechar com o rótulo passado, conteúdo e rodapé opcional.
  - O botão de fechar chama `onClose` por clique e por teclado.
  - Checagem de tipos recusa diálogo sem `title`, sem `closeLabel`, sem `open` ou sem `onClose`.
  - Nenhum texto escrito pelo kit aparece no diálogo.
  - `runAxe` sem violação no diálogo aberto.
  - Nenhum acesso à janela ou ao documento fora de efeitos e da renderização aberta.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library). Deve falhar primeiro: "aberto, aparece como diálogo com o título como nome".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T2 Diálogo: foco preso, Esc e devolução do foco

- **O quê:** fazer o diálogo aberto prender o Tab e o Shift+Tab, chamar `onClose` no Esc, mover o foco para dentro ao abrir e devolvê-lo a quem o tinha ao fechar.
- **Onde:** `src/components/Modal.tsx`, uma peça interna de comportamento de camada em `src/components/layer/` (nome a critério do dev) e `src/components/test/Modal.test.tsx`.
- **Dev:** Tiago
- **Depende de:** T1
- **Reaproveita:** como referência de comportamento atual, o comportamento de camada do portfólio (foco preso, Esc, devolução do foco), sem copiar o que é só do portfólio, como travar a raiz da aplicação pelo identificador.
- **Atende:** RN-09, RN-10, RN-11; CA-12, CA-13, CA-14, CA-16, CA-17, CA-19 (atalhos), CA-20
- **Pronto quando:**
  - Tab no último focável vai ao primeiro; Shift+Tab no primeiro vai ao último; sem outros focáveis, o foco fica dentro.
  - Esc chama `onClose` uma vez.
  - Ao fechar, o foco volta ao elemento de antes; se ele saiu da página, nada quebra.
  - Ao sair da tela sem fechar, o Esc deixa de ser ouvido.
  - O foco inicial segue a resposta de D-04. Até lá, o teste de foco inicial só confere que o foco está dentro do diálogo.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "Tab no último elemento do diálogo leva ao primeiro".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T3 Diálogo: trava de rolagem e carregamento sem janela

- **O quê:** travar a rolagem da página enquanto o diálogo está aberto, devolvendo o estado anterior ao fechar ou sair da tela, e criar o teste que importa o kit e renderiza o diálogo fechado sem janela de navegador.
- **Onde:** a peça de comportamento de camada de T2, uma regra nova no fim de `src/styles/components.css` só para a classe de trava (com prefixo `uk-`), `src/components/test/Modal.test.tsx` e o teste de servidor (em `scripts/test/` ou `src/**/test/`, conforme a saída escolhida no Desenho).
- **Dev:** Tiago
- **Depende de:** T2
- **Reaproveita:** o `runnerImport` usado em `scripts/buildCatalog.ts` e `renderToString` ou `renderToStaticMarkup` de `react-dom/server`, já usado em `src/catalog/buildIconSamples.tsx`.
- **Atende:** RN-04, RN-12; CA-04 (diálogo), CA-18, CA-19 (rolagem)
- **Pronto quando:**
  - Aberto: a página recebe a classe de trava; fechado ou fora da tela: a classe sai e o estado anterior volta.
  - Se a página já estava travada antes de abrir, continua travada ao fechar (ver D-05; o caso de dois diálogos ao mesmo tempo segue a resposta).
  - O teste de servidor confirma que não há janela global, importa o kit e renderiza o diálogo fechado sem erro.
  - As checagens de estilo existentes passam (prefixo `uk-`, uso de tokens).
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "aberto, a página não rola" (hoje a classe não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T4 Diálogo: visual

- **O quê:** aplicar o visual do diálogo (fundo escurecido, caixa, cabeçalho, corpo, rodapé, aparência no celular) conforme a orientação da Helena.
- **Onde:** fim de `src/styles/components.css` e, se precisar de classes novas, `src/components/Modal.tsx`; testes de estilo em `src/styles/test/` quando houver regra verificável (por exemplo, movimento reduzido, alto contraste, hover só onde há ponteiro).
- **Dev:** Tiago
- **Depende de:** T3 e a orientação da Helena
- **Reaproveita:** tokens existentes, as regras de movimento, alto contraste e hover já testadas em `src/styles/test/`.
- **Atende:** RN-07, RN-08; CA-08 (diálogo), CA-09
- **Pronto quando:**
  - Só tokens existentes e classes `uk-`; as checagens de estilo existentes passam sem alteração.
  - No celular, cabe na tela sem rolagem lateral e o botão de fechar tem o alvo de toque mínimo.
  - Se houver animação, ela respeita o movimento reduzido.
  - Gate verde.
- **Teste:** de estilo (node:test) para cada regra verificável pedida pela Helena; o primeiro a falhar é o da primeira regra nova.
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T5 Ampliação de imagem: estrutura, imagem e fechar

- **O quê:** criar a ampliação que, aberta, aparece no fim da página com nome, imagem com texto alternativo, legenda opcional e botão de fechar, todos os textos por propriedade; fechada, não desenha nada.
- **Onde:** `src/components/Lightbox.tsx`, `src/components/test/Lightbox.test.tsx` e uma linha nova no fim das exportações em `src/index.ts`.
- **Dev:** Tiago
- **Depende de:** T4 (fase 1 fechada)
- **Reaproveita:** `IconButton` com `close`, `runAxe` e o padrão de testes do diálogo.
- **Atende:** RN-01, RN-03, RN-15; CA-01, CA-02, CA-03 (ampliação), CA-21, CA-22, CA-26
- **Pronto quando:**
  - Fechada: nada. Aberta: nome por propriedade, imagem com o `alt` passado, legenda só quando passada, botão de fechar que chama `onClose`.
  - Checagem de tipos recusa sem `label`, `closeLabel`, `src` ou `alt`.
  - `runAxe` sem violação aberta.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "aberta, mostra a imagem com o texto alternativo passado".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T6 Ampliação de imagem: teclado e carregamento sem janela

- **O quê:** fazer a ampliação funcionar só com o teclado (foco dentro, botão de fechar alcançável, devolução do foco) e incluí-la no teste de servidor.
- **Onde:** `src/components/Lightbox.tsx`, `src/components/test/Lightbox.test.tsx` e o teste de servidor de T3.
- **Dev:** Tiago
- **Depende de:** T5 e a resposta de D-06 e D-07 para o Esc e a trava de rolagem
- **Reaproveita:** a peça de comportamento de camada de T2 e T3, se D-06 confirmar.
- **Atende:** RN-04, RN-14; CA-04 (ampliação), CA-23, CA-24, CA-25 (depende de D-07)
- **Pronto quando:**
  - Ao abrir, o foco vai para dentro; Tab alcança o botão de fechar e Enter ou Espaço o aciona; o foco não sai enquanto aberta.
  - Ao fechar, o foco volta ao elemento de antes.
  - Esc e trava de rolagem seguem a resposta de D-07.
  - O teste de servidor renderiza a ampliação fechada sem erro.
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "fechar devolve o foco a quem abriu a ampliação".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T7 Ampliação de imagem: visual

- **O quê:** aplicar o visual da ampliação conforme a orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, `src/components/Lightbox.tsx` se precisar de classes, e testes em `src/styles/test/` quando verificável.
- **Dev:** Tiago
- **Depende de:** T6 e a orientação da Helena
- **Reaproveita:** o que T4 criou para o fundo escurecido, se a Helena indicar o mesmo.
- **Atende:** RN-07, RN-08; CA-08 (ampliação), CA-09
- **Pronto quando:** como em T4, para a ampliação; a imagem não passa da largura da tela no celular.
- **Teste:** de estilo, quando houver regra verificável.
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T8 Menu suspenso: botão que abre e fecha

- **O quê:** criar o menu suspenso com o botão de nome vindo por propriedade, que informa aberto ou fechado e mostra ou esconde o painel com as opções.
- **Onde:** `src/components/<NomeDoMenu>.tsx` (nome conforme D-16), teste em `src/components/test/` e uma linha nova no fim das exportações em `src/index.ts`.
- **Dev:** Tiago
- **Depende de:** T7 (fase 2 fechada) e a resposta de D-09 (formato das opções)
- **Reaproveita:** `IconButton` ou `Button`, conforme D-16, e `runAxe`.
- **Atende:** RN-01, RN-03, RN-17; CA-01, CA-02, CA-03 (menu), CA-27, CA-28, CA-33
- **Pronto quando:**
  - Fechado: botão informa fechado; opções fora da tela e fora do Tab.
  - Clique, Enter ou Espaço abre e fecha; o botão informa o estado.
  - Checagem de tipos recusa menu sem `label`.
  - Não trava a rolagem.
  - `runAxe` sem violação aberto e fechado.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "acionar o botão abre o menu e informa que está aberto".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T9 Menu suspenso: escolher uma opção

- **O quê:** permitir escolher cada opção pelo mouse e pelo teclado, avisando quem usa o kit qual foi escolhida.
- **Onde:** os arquivos do menu e seu teste.
- **Dev:** Tiago
- **Depende de:** T8 e as respostas de D-09, D-10 e D-11
- **Reaproveita:** o que T8 criou.
- **Atende:** RN-16; CA-29, CA-30
- **Pronto quando:** cada opção é alcançável e acionável só com teclado, pelo caminho decidido em D-10; a escolha avisa quem usa o kit; o fechamento depois da escolha segue D-11; gate verde.
- **Teste:** unitário. Deve falhar primeiro: "escolher uma opção pelo teclado avisa qual foi escolhida".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T10 Menu suspenso: Esc, perda de foco e carregamento sem janela

- **O quê:** implementar o fechamento pelo Esc e pela perda de foco conforme as respostas, e incluir o menu no teste de servidor.
- **Onde:** os arquivos do menu, seu teste e o teste de servidor de T3.
- **Dev:** Tiago
- **Depende de:** T9 e as respostas de D-08 e D-12
- **Reaproveita:** como referência, o comportamento do menu do portfólio, só onde as respostas coincidirem com ele.
- **Atende:** RN-04, RN-16; CA-04 (menu), CA-31 (depende de D-12), CA-32 (depende de D-08)
- **Pronto quando:** Esc e perda de foco seguem as respostas; o teste de servidor renderiza o menu fechado sem erro; nenhum ouvinte de evento fica ativo depois de fechar ou sair da tela; gate verde.
- **Teste:** unitário e de servidor. O primeiro a falhar depende das respostas (por exemplo, "Esc fecha o menu e devolve o foco ao botão").
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T11 Menu suspenso: visual

- **O quê:** aplicar o visual do menu conforme a orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, os arquivos do menu se precisar de classes e testes em `src/styles/test/` quando verificável.
- **Dev:** Tiago
- **Depende de:** T10 e a orientação da Helena
- **Reaproveita:** tokens e as regras de estilo já testadas.
- **Atende:** RN-07, RN-08; CA-08 (menu), CA-09
- **Pronto quando:** como em T4, para o menu; no celular o painel cabe na tela e cada opção tem o alvo de toque mínimo.
- **Teste:** de estilo, quando houver regra verificável.
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T12 Catálogo: seção de componentes

- **O quê:** criar no catálogo uma seção de componentes que recebe amostras prontas (nome e marcação), do mesmo jeito que a seção de ícones recebe as amostras de ícones.
- **Onde:** `src/catalog/buildCatalogHtml.ts`, um tipo de amostra em `src/catalog/`, `scripts/buildCatalog.ts`, `src/catalog/catalog.css` e os testes em `src/catalog/test/`.
- **Dev:** Tiago
- **Depende de:** T11
- **Reaproveita:** `renderIcons`, `IconSample`, `buildIconSamples.tsx` e o `runnerImport` do gerador.
- **Atende:** RN-05, RN-08; CA-06
- **Pronto quando:**
  - Antes de começar, conferir na `main` e na worktree da #15 se a seção já existe. Se existir, esta tarefa vira só usar o que existe (e é marcada como dispensada no relato).
  - Sem amostras, a seção não aparece e o catálogo fica igual ao de hoje; os testes do catálogo existentes passam sem alteração.
  - A seção só acrescenta código, sem reorganizar o que existe.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "com amostras de componentes, o catálogo mostra a seção de componentes com o nome de cada um".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** pendente

### T13 Catálogo: amostras dos três componentes

- **O quê:** gerar e incluir no catálogo uma amostra de cada componente novo, na forma decidida em D-01, com textos de exemplo escritos só no catálogo.
- **Onde:** um gerador de amostras de componentes em `src/catalog/`, `scripts/buildCatalog.ts` e testes em `src/catalog/test/`.
- **Dev:** Tiago
- **Depende de:** T12 e a resposta de D-01
- **Reaproveita:** `buildIconSamples.tsx` como modelo e `escapeHtml`.
- **Atende:** RN-05; CA-05, CA-06
- **Pronto quando:** o catálogo gerado mostra os três, cada um com nome e amostra; em tela de computador o restante do catálogo aparece como antes; em celular não há rolagem lateral; gate verde, mais `npm run catalog` sem erro.
- **Teste:** unitário (node:test). Deve falhar primeiro: "as amostras trazem o diálogo, a ampliação e o menu".
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** padrao
- **Status:** pendente

### T14 Wiki: páginas e listas dos três componentes

- **O quê:** criar uma página para cada componente novo e acrescentá-los às listas da wiki.
- **Onde:** no clone `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`): páginas novas `Componente-Modal.md`, `Componente-Lightbox.md` e `Componente-<NomeDoMenu>.md`; linhas novas em `Componentes.md` (tabela), `_Sidebar.md` (bloco Componentes) e `Componentes-que-faltam.md`.
- **Dev:** Tiago
- **Depende de:** T13
- **Reaproveita:** o roteiro de `Componente-IconButton.md` (quando usar, quando não usar, propriedades, exemplo, aparência, acessibilidade).
- **Atende:** RN-06; CA-07
- **Pronto quando:**
  - Cada página descreve o que foi entregue, incluindo as respostas das dúvidas e o aviso de que nenhum texto vem do kit.
  - Nas listas, só linhas acrescentadas no fim de cada bloco, sem reorganizar. Em `Componentes-que-faltam.md`, as linhas de diálogo, ampliação e menus são marcadas como já no kit, sem apagar nem mover.
  - A contagem de componentes em `Componentes.md` e `Componentes-que-faltam.md` é atualizada; se a #15 já tiver mudado a contagem, soma-se a ela.
  - Antes de editar, `git pull --rebase` no clone. Commit local com caminhos explícitos, `git commit -m "Docs :bulb: [#16] ..." -- <arquivos>`, sem push.
  - `git show --stat HEAD` no clone mostra só os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das páginas e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** pendente

### T15 Gate final

- **O quê:** rodar as checagens completas depois de todas as tarefas e, se a #15 tiver entrado antes na `main`, depois de atualizar a branch com ela.
- **Onde:** worktree da tarefa.
- **Dev:** Tiago
- **Depende de:** T1 a T14
- **Reaproveita:** os comandos do `package.json`.
- **Atende:** critérios de sucesso; CA-09
- **Pronto quando:** `npx tsc`, `npm test` e `npm run build` passam, com a contagem de testes registrada; `npm run catalog` sem erro; nenhum teste existente alterado.
- **Teste:** nenhum novo.
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** economico
- **Status:** pendente

## Dúvidas

### Dúvidas em aberto

Pedidas pelo usuário para constar (menu suspenso):

- **D-08 (product-owner):** quando o foco sai do menu aberto (Tab para fora ou clique fora), ele fecha ou continua aberto? Para referência, o menu do portfólio hoje fecha quando o foco ou um toque vai para fora. **Bloqueia CA-32 e T10.**
- **D-10 (product-owner):** as teclas de seta servem para andar entre as opções do menu, ou só o Tab? **Bloqueia CA-29 e T9.**

Identificadas nesta especificação:

Catálogo:

- **D-01 (usuário):** como os componentes com comportamento aparecem no catálogo, que hoje é uma página estática gerada sem código de interação (só o do tema)? O diálogo e a ampliação ficam no fim da página e não abrem sem esse código. Opções: (a) mostrar só o botão que os abriria, sem abrir; (b) mostrar a aparência aberta, desenhada no lugar, sem comportamento; (c) acrescentar código de interação ao catálogo. **Bloqueia CA-05 e T13.**

Diálogo:

- **D-02 (product-owner):** clicar fora do diálogo (no fundo escurecido) fecha o diálogo? O portfólio hoje fecha.
- **D-03 (product-owner):** além de prender o foco, o resto da página deve ficar inacessível também para o leitor de tela e para o mouse enquanto o diálogo está aberto? O portfólio faz isso travando a raiz da própria aplicação, o que não serve para um kit genérico.
- **D-04 (product-owner):** ao abrir, para onde vai o foco: o título, o primeiro elemento focável ou o botão de fechar? O portfólio foca o título. **Afeta CA-20.**
- **D-05 (product-owner):** pode haver um diálogo aberto sobre outro (ou uma ampliação sobre um diálogo)? Se sim, o Esc fecha só o de cima e a rolagem só volta quando o último fechar?
- **D-17 (usuário):** o diálogo precisa de tamanhos (largo, grande) e de subtítulo, como no portfólio, ou só o básico nesta entrega?
- **D-18 (product-owner):** o diálogo aberto no servidor (antes de a página carregar no navegador) deve aparecer já aberto, ou só depois que a página carrega? A especificação só garante o diálogo fechado no servidor.

Ampliação de imagem:

- **D-06 (usuário):** a ampliação usa o mesmo comportamento do diálogo (foco preso, devolução do foco, trava de rolagem)? É o que o portfólio faz. **Afeta T6.**
- **D-07 (product-owner):** a ampliação fecha com Esc? E clicando fora da imagem? Trava a rolagem da página? **Bloqueia CA-25 e afeta CA-24.**
- **D-13 (product-owner):** a ampliação mostra uma imagem só, ou várias com anterior e próxima (botões e setas) e contador "n de m", como no portfólio? Se várias, os rótulos dos botões e o formato do contador também vêm por propriedade.
- **D-14 (usuário):** quando a imagem não carrega, a ampliação mostra alguma reserva? O portfólio usa um componente próprio para isso, que não existe no kit.
- **D-15 (product-owner):** o texto alternativo da imagem ampliada pode ser vazio?
- **D-19 (usuário):** a ampliação inclui a miniatura que a abre, ou só a camada ampliada, aberta por quem usa o kit (como no portfólio)?

Menu suspenso:

- **D-09 (product-owner):** o menu é uma lista de ações (cada opção faz uma coisa e o menu é anunciado como menu ao leitor de tela) ou um painel que mostra qualquer conteúdo (como o menu de configurações do portfólio, com alternadores dentro)? A resposta define o formato das opções e se o leitor de tela anuncia "menu". **Bloqueia T8 a T10.**
- **D-11 (product-owner):** depois de escolher uma opção, o menu fecha? **Afeta CA-30.**
- **D-12 (product-owner):** o Esc fecha o menu e devolve o foco ao botão? O portfólio faz assim. **Afeta CA-31.**
- **D-16 (usuário):** qual o nome do componente no kit (por exemplo, `Menu` ou `DropdownMenu`) e o botão é só ícone, só texto ou os dois?

Visual e organização:

- **D-20 (usuário):** quem escreve o CSS do visual: o Tiago, seguindo a orientação da Helena, ou a própria Helena? **Afeta T4, T7 e T11.**
